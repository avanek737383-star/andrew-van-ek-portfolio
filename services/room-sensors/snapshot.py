"""Validation shared by the restricted SSH receiver and public read-only server."""
import math
from datetime import datetime, timezone

ALLOWED = {'schema_version', 'observed_at', 'source_connected', 'temperature_c',
           'light_level', 'board_uptime_s', 'mining',
           'sound_level', 'accel_g', 'neopixel_pct', 'ram_used_bytes', 'ram_total_bytes',
           'touch'}
TOUCH_PADS = {'a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'tx'}
MINING_STATES = {'connected', 'mining', 'retrying', 'board-unavailable'}


def timestamp(value):
    if not isinstance(value, str) or len(value) > 45:
        raise ValueError('Invalid timestamp')
    result = datetime.fromisoformat(value.replace('Z', '+00:00'))
    if result.tzinfo is None:
        raise ValueError('Timestamp needs a timezone')
    return result.astimezone(timezone.utc)


def number(value, low, high):
    if isinstance(value, bool) or not isinstance(value, (float, int)):
        raise ValueError('Expected a number')
    if not math.isfinite(value) or not low <= value <= high:
        raise ValueError('Number outside sensor range')
    return value


def validate(data, now=None):
    now = now or datetime.now(timezone.utc)
    if not isinstance(data, dict) or set(data) - ALLOWED or data.get('schema_version') != 1:
        raise ValueError('Invalid snapshot schema')
    if type(data.get('source_connected')) is not bool:
        raise ValueError('Invalid connection state')
    observed = timestamp(data.get('observed_at'))
    if not -300 <= (now-observed).total_seconds() <= 86400:
        raise ValueError('Snapshot timestamp outside the accepted window')
    clean = {'schema_version': 1, 'observed_at': observed.isoformat(),
             'source_connected': data['source_connected'],
             'temperature_c': number(data.get('temperature_c'), -40, 125),
             'light_level': number(data.get('light_level'), 0, 330),
             'board_uptime_s': number(data.get('board_uptime_s'), 0, 1e12)}

    if 'sound_level' in data and data['sound_level'] is not None:
        clean['sound_level'] = number(data['sound_level'], 0, 5000)
    if 'accel_g' in data and data['accel_g'] is not None:
        clean['accel_g'] = number(data['accel_g'], 0, 100)
    if 'neopixel_pct' in data and data['neopixel_pct'] is not None:
        clean['neopixel_pct'] = number(data['neopixel_pct'], 0, 100)
    if 'ram_used_bytes' in data and data['ram_used_bytes'] is not None:
        clean['ram_used_bytes'] = number(data['ram_used_bytes'], 0, 10000000)
    if 'ram_total_bytes' in data and data['ram_total_bytes'] is not None:
        clean['ram_total_bytes'] = number(data['ram_total_bytes'], 1, 10000000)

    if 'touch' in data and data['touch'] is not None:
        touch = data['touch']
        if not isinstance(touch, dict) or not touch or set(touch) - TOUCH_PADS:
            raise ValueError('Invalid touch pads')
        clean_touch = {}
        for pad, reading in touch.items():
            if not isinstance(reading, dict) or set(reading) != {'raw', 'touched'}:
                raise ValueError('Invalid touch reading')
            if type(reading['touched']) is not bool:
                raise ValueError('Invalid touch state')
            raw = number(reading['raw'], 0, 1000000)
            if int(raw) != raw:
                raise ValueError('Touch raw value must be an integer')
            clean_touch[pad] = {'raw': int(raw), 'touched': reading['touched']}
        clean['touch'] = clean_touch

    mining = data.get('mining')
    if mining is not None:
        if not isinstance(mining, dict) or set(mining) != {'status','updated_at','hashrate_hs','accepted_shares'}:
            raise ValueError('Invalid mining status')
        if mining['status'] not in MINING_STATES:
            raise ValueError('Unknown mining state')
        updated = timestamp(mining['updated_at'])
        if not -300 <= (now-updated).total_seconds() <= 86400:
            raise ValueError('Mining timestamp outside the accepted window')
        shares = number(mining['accepted_shares'], 0, 1e12)
        if int(shares) != shares:
            raise ValueError('Share count must be an integer')
        clean['mining'] = {'status': mining['status'], 'updated_at': updated.isoformat(),
                           'hashrate_hs': number(mining['hashrate_hs'], 0, 1e8),
                           'accepted_shares': int(shares)}
    return clean


# Sound conversion: Adafruit's _normalized_rms() (used by cp.sound_level) is the
# RMS of mean-removed unsigned 16-bit PDM samples with no scaling applied, so raw
# counts convert to a dBFS-style relative level against the 2**15 full scale.
SOUND_FULL_SCALE = 32768
SOUND_FLOOR_RMS = 1.0
SOUND_METER_MAX_RMS = 120.0
SOUND_BAND_RMS = (25.0, 50.0, 100.0)


def _sound_db_exact(rms):
    return 20 * math.log10(max(rms, SOUND_FLOOR_RMS) / SOUND_FULL_SCALE)


def sound_db(rms):
    """Relative decibels for a raw sound_level RMS count (None passes through)."""
    if rms is None:
        return None
    return round(_sound_db_exact(rms), 1)


# Presence interpretation: four touch pads carry alligator clips attached to
# desk items. Andrew moved the board from the Windows PC to the NUC on
# December 18, 2026 and re-clipped the pads: a1 = stylus, a2 = Dan's PC
# (the OptiPlex), a5 = keychain with a USB-C to Lightning adapter, and
# a6 = the Windows PC headphone jack (red clip on the 3.5mm plug). a3, a4,
# and tx are bare. The clips were attached when TouchIn calibrated, so the
# `touched` flag never trips reliably; presence is read from the raw
# capacitance instead. Bare pads idle at roughly 80-120 counts, while the
# attached baselines measured on the NUC on December 18, 2026 were
# a1 ~252-476, a2 ~248-910 (a whole PC chassis is a noisy conductor),
# a5 ~154-318, and a6 ~289-10000 (the headphone jack swings hard and can
# saturate the count). Each threshold sits between the bare cluster and
# that pad's weakest attached reading, with margin on both sides.
PRESENCE_THRESHOLDS = {'a1': 170, 'a2': 170, 'a5': 140, 'a6': 180}
TOUCH_LABELS = {'a1': 'Stylus', 'a2': "Dan's PC (OptiPlex)",
                'a5': 'Keychain USB-C\u2192Lightning adapter',
                'a6': 'Windows PC headphone jack'}


def presence_view(touch):
    """Per-pad presence booleans from raw touch counts (None when unknown)."""
    if not isinstance(touch, dict):
        return None
    result = {}
    for pad, threshold in PRESENCE_THRESHOLDS.items():
        reading = touch.get(pad)
        raw = reading.get('raw') if isinstance(reading, dict) else None
        if isinstance(raw, bool) or not isinstance(raw, (int, float)):
            result[pad] = None
        else:
            result[pad] = raw >= threshold
    return result


def public_view(data, now=None):
    now = now or datetime.now(timezone.utc)
    age = max(0, (now-timestamp(data['observed_at'])).total_seconds())
    state = 'live' if data['source_connected'] and age <= 60 else 'stale'
    if not data['source_connected']:
        state = 'disconnected'
    view = {'schema_version': 1, 'status': state, 'age_seconds': round(age, 1),
            'observed_at': data['observed_at'], 'served_at': now.isoformat(),
            'device': 'Circuit Playground Bluefruit',
            'temperature_f': round(data['temperature_c']*1.8+32, 1),
            'light_percent': round(data['light_level']/330*100, 1),
            'light_level': data['light_level'], 'light_scale_max': 330,
            'mining': data.get('mining')}

    view['sound_level'] = round(data['sound_level'], 1) if 'sound_level' in data and data['sound_level'] is not None else None
    view['sound_db'] = sound_db(data['sound_level']) if 'sound_level' in data and data['sound_level'] is not None else None
    view['sound_db_floor'] = round(_sound_db_exact(SOUND_FLOOR_RMS), 2)
    view['sound_db_meter_max'] = round(_sound_db_exact(SOUND_METER_MAX_RMS), 2)
    view['sound_db_bands'] = [round(_sound_db_exact(band), 2) for band in SOUND_BAND_RMS]
    view['accel_g'] = round(data['accel_g'], 2) if 'accel_g' in data and data['accel_g'] is not None else None
    view['neopixel_pct'] = round(data['neopixel_pct'], 1) if 'neopixel_pct' in data and data['neopixel_pct'] is not None else None
    view['touch'] = data.get('touch')
    view['presence'] = presence_view(data.get('touch'))
    view['presence_thresholds'] = dict(PRESENCE_THRESHOLDS)
    view['touch_labels'] = dict(TOUCH_LABELS)

    if ('ram_used_bytes' in data and 'ram_total_bytes' in data and
            data['ram_used_bytes'] is not None and data['ram_total_bytes'] is not None):
        view['ram_used_kb'] = round(data['ram_used_bytes'] / 1024, 1)
        view['ram_total_kb'] = round(data['ram_total_bytes'] / 1024, 1)
        view['ram_percent'] = round((data['ram_used_bytes'] / data['ram_total_bytes']) * 100, 1)
    else:
        view['ram_used_kb'] = None
        view['ram_total_kb'] = None
        view['ram_percent'] = None

    is_mining = data.get('mining') and data['mining'].get('status') == 'mining'
    view['cpu_percent'] = 100.0 if is_mining else 0.0
    view['cpu_info'] = '100% · Duino SHA-1 Mining' if is_mining else '0% · Idle'

    return view
