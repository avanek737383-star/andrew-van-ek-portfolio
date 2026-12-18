#!/usr/bin/env python3
"""Forced-command SSH receiver: accept only bounded, validated sensor JSON."""
import json
import os
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from snapshot import timestamp, validate

TARGET = Path.home() / '.local/share/portfolio-room-sensors/latest.json'


def is_stale_snapshot(clean, existing):
    """True when `existing` was observed after the incoming snapshot.

    The board moved from the Windows PC to the NUC on December 18, 2026,
    but the old Windows publisher kept uploading its last (disconnected,
    hours-old) sample. A snapshot must never move the public reading
    backwards in time, whoever sends it.
    """
    if not isinstance(existing, dict):
        return False
    try:
        return timestamp(clean['observed_at']) < timestamp(existing['observed_at'])
    except (ValueError, TypeError, KeyError):
        return False


def main():
    raw = sys.stdin.buffer.read(4097)
    if len(raw) > 4096:
        raise ValueError('Snapshot exceeds the byte limit')
    clean = validate(json.loads(raw))
    try:
        existing = json.loads(TARGET.read_text(encoding='utf-8'))
    except (OSError, ValueError):
        existing = None
    if is_stale_snapshot(clean, existing):
        print('Stale snapshot ignored', file=sys.stderr)
        raise SystemExit(1)
    clean['received_at'] = datetime.now(timezone.utc).isoformat()
    TARGET.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
    name = None
    try:
        with tempfile.NamedTemporaryFile(mode='w', encoding='utf-8', dir=TARGET.parent,
                                         prefix='.incoming-', delete=False) as f:
            name = f.name
            json.dump(clean, f, separators=(',', ':'), allow_nan=False)
            f.flush()
            os.fsync(f.fileno())
        os.replace(name, TARGET)
        print('accepted')
    finally:
        if name and os.path.exists(name):
            os.unlink(name)


if __name__ == '__main__':
    try:
        main()
    except (ValueError, TypeError, KeyError, OSError):
        print('Snapshot rejected', file=sys.stderr)
        raise SystemExit(1)
