import json
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

from board_host import load_credentials, parse_sensor_line
from ingest import is_stale_snapshot
from snapshot import public_view, validate


class BoardHostTests(unittest.TestCase):
    def test_parse_full_sensor_frame(self):
        sample = parse_sensor_line(
            "SENSOR,20.350,88,1461.4,90.9,0.99,100.0,28576,142080,"
            "325,0,350,1,81,0,82,0,232,0,621,1,90,0")
        self.assertEqual(sample["temperature_c"], 20.35)
        self.assertEqual(sample["light_level"], 88)
        self.assertEqual(sample["touch"]["a1"], {"raw": 325, "touched": False})
        self.assertEqual(sample["touch"]["a2"], {"raw": 350, "touched": True})
        self.assertEqual(sample["touch"]["a5"]["raw"], 232)
        self.assertEqual(sample["touch"]["a6"]["raw"], 621)
        # The parsed frame must pass the shared snapshot validation.
        sample["mining"] = {"status": "mining",
                            "updated_at": sample["observed_at"],
                            "hashrate_hs": 2700, "accepted_shares": 7}
        validate(sample)

    def test_parse_rejects_garbage_and_out_of_range(self):
        self.assertIsNone(parse_sensor_line("hello"))
        self.assertIsNone(parse_sensor_line("SENSOR,999,88,10"))
        self.assertIsNone(parse_sensor_line("SENSOR,20,999,10"))

    def test_credentials_from_settings_cfg(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "Settings.cfg"
            path.write_text("[PC Miner]\nusername = tester\n"
                            "mining_key = not-a-real-key\n")
            self.assertEqual(load_credentials(path),
                             ("tester", "not-a-real-key"))
            path.write_text("[PC Miner]\nusername = bad,name\n"
                            "mining_key = x\n")
            self.assertIsNone(load_credentials(path))
            self.assertIsNone(load_credentials(Path(tmp) / "missing.cfg"))

    def test_credentials_from_json(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "mining.json"
            path.write_text(json.dumps({"username": "tester",
                                        "mining_key": "not-a-real-key"}))
            self.assertEqual(load_credentials(path),
                             ("tester", "not-a-real-key"))

    def test_presence_labels_and_thresholds(self):
        now = datetime.now(timezone.utc)
        sample = {"schema_version": 1, "observed_at": now.isoformat(),
                  "source_connected": True, "temperature_c": 20,
                  "light_level": 33, "board_uptime_s": 10,
                  "touch": {"a1": {"raw": 300, "touched": False},
                            "a2": {"raw": 350, "touched": False},
                            "a3": {"raw": 81, "touched": False},
                            "a5": {"raw": 240, "touched": False},
                            "a6": {"raw": 900, "touched": True}}}
        view = public_view(validate(sample, now), now)
        self.assertEqual(view["presence"],
                         {"a1": True, "a2": True, "a5": True, "a6": True})
        self.assertEqual(view["touch_labels"]["a1"], "Stylus")
        self.assertEqual(view["touch_labels"]["a2"], "Dan's PC (OptiPlex)")
        self.assertIn("keychain", view["touch_labels"]["a5"].lower())
        self.assertIn("headphone", view["touch_labels"]["a6"].lower())
        self.assertNotIn("a3", view["presence"])

    def test_ingest_rejects_older_snapshot(self):
        now = datetime.now(timezone.utc)
        existing = {"observed_at": now.isoformat()}
        older = {"observed_at": (now - timedelta(hours=1)).isoformat()}
        newer = {"observed_at": (now + timedelta(seconds=10)).isoformat()}
        self.assertTrue(is_stale_snapshot(older, existing))
        self.assertFalse(is_stale_snapshot(newer, existing))
        self.assertFalse(is_stale_snapshot(older, None))
        self.assertFalse(is_stale_snapshot(older, {"observed_at": "junk"}))


if __name__ == "__main__":
    unittest.main()
