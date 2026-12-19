#!/usr/bin/env python3
"""Linux/NUC host for the Circuit Playground Bluefruit room-sensor board.

Replaces the Windows MinerHost.ps1 + Publish-Sensors.ps1 pair now that the
board is plugged into the NUC itself (December 18, 2026). It loads the same
board_worker.py into the board's RAM over the CircuitPython raw REPL on every
connection (flash untouched), parses the SENSOR frames, runs the Duino-Coin
mining loop against the pool, and writes the validated snapshot atomically
where the read-only room-sensors API (server.py, port 8096) already reads it.

Standard library only: serial is termios + os, no pyserial dependency.

Mining credentials are read in place from the NUC's existing Duino PC miner
config (Settings.cfg, [PC Miner] username/mining_key) or a private JSON file
with username/mining_key. They are never printed, logged, or copied. Without
usable credentials the host still publishes sensors (sensor-only mode) and
reports mining as retrying.
"""
import argparse
import configparser
import fcntl
import glob
import json
import os
import re
import select
import socket
import struct
import sys
import termios
import time
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from snapshot import validate  # noqa: E402

__version__ = "2.0.0"

USB_VENDOR = "239a"   # Adafruit
USB_PRODUCT = "8046"  # Circuit Playground Bluefruit
PAD_NAMES = ("a1", "a2", "a3", "a4", "a5", "a6", "tx")
SENSOR_RE = re.compile(
    r"^SENSOR,(-?\d+(?:\.\d+)?),(\d+),(\d+(?:\.\d+)?)"
    r"(?:,(\d+(?:\.\d+)?),(\d+(?:\.\d+)?),(\d+(?:\.\d+)?),(\d+),(\d+))?"
    r"(?:,(\d+),([01]),(\d+),([01]),(\d+),([01]),(\d+),([01]),"
    r"(\d+),([01]),(\d+),([01]),(\d+),([01]))?$")
RESULT_RE = re.compile(r"^([01]+),([01]+),(DUCOID[0-9A-F]+)$")
# Known-answer self-test job, same one the Windows host used (answer: 50).
SELF_TEST_JOB = ("ba29a15896fd2d792d5c4b60668bf2b9feebc51d,"
                 "d0beba883d7e8cd119ea2b0e09b78f60f29e0968,10,")


class BoardError(OSError):
    """The board serial link failed (unplug, reset, rejected job)."""


def log(message):
    print(datetime.now(timezone.utc).isoformat(), message, flush=True)


def parse_sensor_line(line):
    """Parse one board SENSOR frame into a snapshot dict, or None."""
    match = SENSOR_RE.match(line.strip())
    if not match:
        return None
    celsius = float(match.group(1))
    light = int(match.group(2))
    if not (-40 <= celsius <= 125 and 0 <= light <= 330):
        return None
    sample = {
        "schema_version": 1,
        "observed_at": datetime.now(timezone.utc).isoformat(),
        "source_connected": True,
        "temperature_c": celsius,
        "light_level": light,
        "board_uptime_s": float(match.group(3)),
    }
    if match.group(4) is not None:
        sample["sound_level"] = float(match.group(4))
        sample["accel_g"] = float(match.group(5))
        sample["neopixel_pct"] = float(match.group(6))
        sample["ram_used_bytes"] = int(match.group(7))
        sample["ram_total_bytes"] = int(match.group(8))
    if match.group(9) is not None:
        sample["touch"] = {
            pad: {"raw": int(match.group(9 + 2 * i)),
                  "touched": match.group(10 + 2 * i) == "1"}
            for i, pad in enumerate(PAD_NAMES)
        }
    return sample


def find_board():
    """Return the /dev/ttyACM* path of the Bluefruit (by USB VID:PID)."""
    candidates = sorted(glob.glob("/dev/ttyACM*"))
    for path in candidates:
        node = Path("/sys/class/tty") / Path(path).name / "device"
        for _ in range(5):
            try:
                vendor = (node / "idVendor").read_text().strip().lower()
                product = (node / "idProduct").read_text().strip().lower()
            except OSError:
                node = node.parent
                continue
            if vendor == USB_VENDOR and product == USB_PRODUCT:
                return path
            break
    # Sysfs layout surprise: a lone ttyACM is almost certainly the board.
    return candidates[0] if len(candidates) == 1 else None


def open_serial(path):
    fd = os.open(path, os.O_RDWR | os.O_NOCTTY | os.O_NONBLOCK)
    attrs = termios.tcgetattr(fd)
    attrs[0] = 0  # iflag: raw input
    attrs[1] = 0  # oflag: raw output
    attrs[3] = 0  # lflag: no echo/canonical/signals
    attrs[2] = termios.CS8 | termios.CREAD | termios.CLOCAL
    attrs[4] = termios.B115200
    attrs[5] = termios.B115200
    attrs[6][termios.VMIN] = 0
    attrs[6][termios.VTIME] = 1
    termios.tcsetattr(fd, termios.TCSANOW, attrs)
    try:  # assert DTR/RTS like the Windows host did (DtrEnable)
        fcntl.ioctl(fd, termios.TIOCMBIS,
                    struct.pack("I", termios.TIOCM_DTR | termios.TIOCM_RTS))
    except OSError:
        pass
    return fd


def load_credentials(path):
    """Return (username, mining_key) from an existing config, or None.

    Supports the Duino PC miner Settings.cfg ([PC Miner] section) and a
    private JSON file {"username": ..., "mining_key": ...}. Values are
    validated and returned to the caller only; never logged.
    """
    try:
        if str(path).endswith(".json"):
            data = json.loads(Path(path).read_text(encoding="utf-8"))
            username, key = str(data["username"]), str(data["mining_key"])
        else:
            parser = configparser.ConfigParser()
            if not parser.read(path):
                return None
            username = parser.get("PC Miner", "username")
            key = parser.get("PC Miner", "mining_key")
    except (OSError, ValueError, KeyError, configparser.Error):
        return None
    if not re.fullmatch(r"[A-Za-z0-9_-]+", username or ""):
        return None
    if not key or any(c in key for c in ",\r\n"):
        return None
    return username, key


class Board:
    """Serial link to the board: worker loading, sensor frames, job results."""

    def __init__(self, fd, on_sample):
        self.fd = fd
        self.on_sample = on_sample
        self.buffer = b""
        self.results = []

    def write(self, data):
        if isinstance(data, str):
            data = data.encode()
        while data:
            try:
                written = os.write(self.fd, data)
            except OSError as error:
                raise BoardError(f"Board write failed: {error}") from error
            data = data[written:]

    def _drain_raw(self, seconds):
        end = time.monotonic() + seconds
        data = b""
        while time.monotonic() < end:
            ready, _, _ = select.select([self.fd], [], [], 0.1)
            if ready:
                try:
                    chunk = os.read(self.fd, 4096)
                except OSError as error:
                    raise BoardError(f"Board read failed: {error}") from error
                if not chunk:
                    raise BoardError("Board serial closed")
                data += chunk
        return data

    def load_worker(self, code):
        self.write(b"\x02\x03\x03")  # exit raw REPL, interrupt running code
        time.sleep(0.7)
        self._drain_raw(0.5)
        self.write(b"\r\x01")  # enter raw REPL
        greeting = b""
        end = time.monotonic() + 8
        while b"raw REPL; CTRL-B to exit" not in greeting:
            if time.monotonic() > end:
                raise BoardError("CircuitPython raw REPL did not respond")
            greeting += self._drain_raw(0.3)
        for offset in range(0, len(code), 128):
            self.write(code[offset:offset + 128])
            time.sleep(0.01)
        self.write(b"\x04")  # execute
        self.buffer = b""
        self.results.clear()
        self.pump(1.0)

    def reset_board(self):
        """Soft-reset the board so no stale pin claims survive.

        Interrupting the worker does not release its TouchIn pins:
        CircuitPython keeps them claimed, so a host restart that simply
        reloads the worker gets "pin in use" for every pad and reports
        raw 0 forever (seen December 18, 2026). A reset is what a replug
        does anyway; the flash program restarts and is interrupted again
        by load_worker.
        """
        self.write(b"\x02\x03\x03")
        time.sleep(0.7)
        self._drain_raw(0.5)
        self.write(b"\r\x01")
        greeting = b""
        end = time.monotonic() + 8
        while b"raw REPL; CTRL-B to exit" not in greeting:
            if time.monotonic() > end:
                raise BoardError("CircuitPython raw REPL did not respond")
            greeting += self._drain_raw(0.3)
        self.write(b"import microcontroller; microcontroller.reset()")
        self.write(b"\x04")
        time.sleep(0.5)

    def _handle_line(self, line):
        sample = parse_sensor_line(line)
        if sample is not None:
            self.on_sample(sample)
            return
        match = RESULT_RE.match(line.strip())
        if match:
            self.results.append((int(match.group(1), 2),
                                 int(match.group(2), 2), match.group(3)))
        elif line.startswith("ERROR,"):
            raise BoardError("Board rejected a mining job")

    def pump(self, seconds):
        """Read board output for up to `seconds`, dispatching complete lines."""
        end = time.monotonic() + seconds
        while True:
            remaining = end - time.monotonic()
            if remaining <= 0:
                return
            ready, _, _ = select.select([self.fd], [], [], min(remaining, 0.2))
            if not ready:
                continue
            try:
                chunk = os.read(self.fd, 4096)
            except OSError as error:
                raise BoardError(f"Board read failed: {error}") from error
            if not chunk:
                raise BoardError("Board serial closed")
            self.buffer += chunk
            if len(self.buffer) > 32768:
                raise BoardError("Board input exceeded the frame limit")
            while b"\n" in self.buffer:
                raw, self.buffer = self.buffer.split(b"\n", 1)
                self._handle_line(raw.decode(errors="replace").strip())

    def wait_result(self, timeout=90):
        end = time.monotonic() + timeout
        while time.monotonic() < end:
            if self.results:
                return self.results.pop(0)
            self.pump(0.2)
        raise BoardError("Board mining result timed out")


class Host:
    def __init__(self, args):
        self.args = args
        self.snapshot_path = args.snapshot
        self.state_path = args.state_dir / "host-state.json"
        self.last_sample = None
        self.accepted = 0
        self.hashrate = 0.0
        self.mining_status = "board-unavailable"
        self.mining_updated = datetime.now(timezone.utc)
        self._seed_state()

    def _seed_state(self):
        # Never let the public share count regress across host moves/restarts.
        for path in (self.state_path, self.snapshot_path):
            try:
                mining = json.loads(path.read_text(encoding="utf-8")).get("mining") or {}
                self.accepted = max(self.accepted, int(mining.get("accepted_shares", 0)))
                self.hashrate = max(self.hashrate, float(mining.get("hashrate_hs", 0)))
            except (OSError, ValueError, TypeError, AttributeError):
                continue

    def _save_state(self):
        try:
            self.state_path.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
            tmp = self.state_path.with_suffix(".tmp")
            tmp.write_text(json.dumps({"mining": {
                "accepted_shares": self.accepted,
                "hashrate_hs": self.hashrate}}), encoding="utf-8")
            os.replace(tmp, self.state_path)
        except OSError:
            pass

    def set_mining_status(self, status):
        self.mining_status = status
        self.mining_updated = datetime.now(timezone.utc)

    def mining_view(self):
        return {"status": self.mining_status,
                "updated_at": self.mining_updated.isoformat(),
                "hashrate_hs": round(self.hashrate, 2),
                "accepted_shares": self.accepted}

    def publish(self, sample):
        # A retrying/unavailable miner is a current state while this host
        # is alive and retrying; keep its timestamp honest and fresh so
        # validation never rejects sensor snapshots over a stale status.
        if self.mining_status in ("retrying", "board-unavailable") and \
                (datetime.now(timezone.utc) - self.mining_updated).total_seconds() > 30:
            self.mining_updated = datetime.now(timezone.utc)
        payload = dict(sample)
        payload["mining"] = self.mining_view()
        try:
            clean = validate(payload)
        except ValueError as error:
            log(f"Snapshot rejected locally: {error}")
            return
        clean["received_at"] = datetime.now(timezone.utc).isoformat()
        self.snapshot_path.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
        tmp = self.snapshot_path.with_name(
            f".incoming-host-{os.getpid()}.tmp")
        tmp.write_text(json.dumps(clean, separators=(",", ":")),
                       encoding="utf-8")
        os.replace(tmp, self.snapshot_path)

    def on_sample(self, sample):
        self.last_sample = sample
        self.publish(sample)

    def mark_disconnected(self):
        self.set_mining_status("board-unavailable")
        if self.last_sample is not None:
            sample = dict(self.last_sample)
            sample["source_connected"] = False
            self.publish(sample)

    # -- pool ------------------------------------------------------------
    def _pool_recv(self, sock, board, timeout=30):
        end = time.monotonic() + timeout
        data = b""
        sock.setblocking(False)
        while time.monotonic() < end:
            ready, _, _ = select.select([sock, board.fd], [], [],
                                        0.3 if data else 0.2)
            if board.fd in ready:
                board.pump(0.05)
            if sock in ready:
                chunk = sock.recv(2048)
                if not chunk:
                    raise OSError("Pool disconnected")
                data += chunk
                if b"\n" in data:
                    break
            elif data:
                break  # pool went idle: the message is complete
        if not data:
            raise TimeoutError("Pool response timed out")
        return data.decode(errors="replace").strip()

    def mine(self, board, credentials, difficulty):
        username, key = credentials
        while True:
            sock = None
            try:
                # The pool endpoint rejects the default Python-urllib
                # user agent (HTTPError); identify the miner instead.
                request = urllib.request.Request(
                    "https://server.duinocoin.com/getPool",
                    headers={"User-Agent":
                             f"CircuitPython Sensor Miner {__version__}"})
                with urllib.request.urlopen(request, timeout=15) as response:
                    pool = json.loads(response.read().decode())
                if not pool.get("success"):
                    raise RuntimeError("Pool discovery failed")
                sock = socket.create_connection(
                    (str(pool["ip"]), int(pool["port"])), timeout=15)
                self._pool_recv(sock, board)  # pool greeting
                log("Mining pool connected")
                while True:
                    board.pump(0.05)
                    sock.sendall(f"JOB,{username},{difficulty},{key}".encode())
                    job = self._pool_recv(sock, board).split(",")
                    if (len(job) < 3
                            or not re.fullmatch(r"[0-9a-fA-F]{40}", job[0])
                            or not re.fullmatch(r"[0-9a-fA-F]{40}", job[1])
                            or not job[2].isdigit()):
                        raise RuntimeError("Pool returned an invalid job")
                    board.write(",".join(job[:3]) + ",")
                    nonce, elapsed_us, uid = board.wait_result()
                    self.hashrate = round((nonce + 1) * 1_000_000 / elapsed_us, 2)
                    sock.sendall(
                        f"{nonce},{self.hashrate:.2f},"
                        f"CircuitPython Sensor Miner {__version__},"
                        f"CircuitPlayground,{uid}".encode())
                    feedback = self._pool_recv(sock, board)
                    if feedback.startswith(("GOOD", "BLOCK")):
                        self.accepted += 1
                    self.set_mining_status("mining")
                    self._save_state()
                    safe = re.sub(r"[^A-Za-z0-9_-]", "", feedback)
                    log(f"Share {safe}; accepted={self.accepted}; "
                        f"H/s={self.hashrate:.0f}")
                    # Publish promptly so mining freshness tracks shares,
                    # not just the board's 10-second sensor cadence.
                    if self.last_sample is not None:
                        self.publish(self.last_sample)
            except (OSError, ValueError, KeyError, RuntimeError) as error:
                # Board serial errors must escape to the reconnect loop;
                # pool/network errors retry here while sensors keep flowing.
                if isinstance(error, BoardError):
                    raise
                log(f"Pool session interrupted ({type(error).__name__}); "
                    "retrying in 10s")
                self.set_mining_status("retrying")
                if self.last_sample is not None:
                    self.publish(self.last_sample)
                if sock is not None:
                    sock.close()
                board.pump(10)  # raises if the board itself went away

    # -- main loop ---------------------------------------------------------
    def run_board_session(self, device):
        code = self.args.worker.read_bytes()
        fd = open_serial(device)
        board = Board(fd, self.on_sample)
        try:
            board.reset_board()
        except BoardError:
            log("Board reset did not respond; loading worker anyway")
        finally:
            try:
                os.close(fd)
            except OSError:
                pass
        # Wait for USB re-enumeration (the ttyACM number can change).
        deadline = time.monotonic() + 20
        new_device = None
        while time.monotonic() < deadline:
            candidate = self.args.device or find_board()
            if candidate is not None:
                new_device = candidate
                break
            time.sleep(0.5)
        if new_device is None:
            raise BoardError("Board did not re-enumerate after reset")
        device = new_device
        time.sleep(1.0)  # let the flash program start so it can be interrupted
        fd = open_serial(device)
        board = Board(fd, self.on_sample)
        try:
            board.load_worker(code)
            board.write(SELF_TEST_JOB)
            nonce, elapsed_us, _uid = board.wait_result()
            if nonce != 50:
                raise RuntimeError("Known-answer mining self-test failed")
            self.hashrate = 50 * 1_000_000 / elapsed_us
            log(f"Board connected on {device}; self-test passed "
                f"({self.hashrate:.0f} H/s)")
            self.set_mining_status("connected")
            if self.last_sample is not None:
                self.publish(self.last_sample)
            if self.hashrate > 1000:
                difficulty = "DUE"
            elif self.hashrate > 550:
                difficulty = "ARM"
            elif self.hashrate > 380:
                difficulty = "MEGA"
            else:
                difficulty = "AVR"
            # Private JSON first: the old default pointed into the Duino
            # PC miner folder, so deleting that miner (Dec 18, 2026)
            # silently dropped the board to sensor-only on restart.
            credentials = None if self.args.sensor_only else (
                load_credentials(self.args.state_dir / "mining.json")
                or load_credentials(self.args.mining_config))
            if credentials is None:
                log("No usable mining credentials; sensor-only mode "
                    "(mining reported as retrying)")
                self.set_mining_status("retrying")
                while True:
                    board.pump(5)
                    if not self.args.sensor_only:
                        credentials = (
                            load_credentials(self.args.state_dir / "mining.json")
                            or load_credentials(self.args.mining_config))
                        if credentials is not None:
                            log("Mining credentials appeared; starting miner")
                            break
            self.mine(board, credentials, difficulty)
        finally:
            try:
                os.close(fd)
            except OSError:
                pass

    def run(self):
        self.args.state_dir.mkdir(parents=True, exist_ok=True, mode=0o700)
        lock_fd = os.open(self.args.state_dir / "host.lock",
                          os.O_CREAT | os.O_RDWR, 0o600)
        try:
            fcntl.flock(lock_fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError:
            log("Another board host instance is already running; exiting")
            return 0
        log(f"Circuit Playground Bluefruit NUC host v{__version__} starting; "
            f"seeded accepted_shares={self.accepted}")
        while True:
            device = self.args.device or find_board()
            if device is None:
                log("Circuit Playground Bluefruit not found on USB; "
                    "waiting (stats will show board disconnected)")
                self.mark_disconnected()
                time.sleep(5)
                continue
            try:
                self.run_board_session(device)
            except (OSError, RuntimeError, TimeoutError) as error:
                log(f"Board session failed ({type(error).__name__}: {error}); "
                    "reconnecting in 5s")
                self.mark_disconnected()
                time.sleep(5)


def main():
    here = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--device", default=None,
                        help="serial device (default: auto-detect by USB ID)")
    parser.add_argument("--worker", type=Path,
                        default=here / "windows" / "board_worker.py")
    parser.add_argument("--snapshot", type=Path,
                        default=Path.home() / ".local/share/"
                        "portfolio-room-sensors/latest.json")
    parser.add_argument("--state-dir", type=Path,
                        default=Path.home() / ".local/share/"
                        "portfolio-room-sensors")
    parser.add_argument("--mining-config", type=Path,
                        default=Path.home() / "duino-pc-miner/Settings.cfg",
                        help="existing Duino config holding the mining "
                             "credentials (read in place, never logged)")
    parser.add_argument("--sensor-only", action="store_true")
    args = parser.parse_args()
    return Host(args).run()


if __name__ == "__main__":
    raise SystemExit(main())
