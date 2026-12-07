import copy
import unittest
from datetime import datetime, timedelta, timezone
from snapshot import validate, public_view


class SnapshotTests(unittest.TestCase):
    def setUp(self):
        self.now = datetime.now(timezone.utc)
        self.sample = {'schema_version': 1, 'observed_at': self.now.isoformat(),
            'source_connected': True, 'temperature_c': 20, 'light_level': 33, 'board_uptime_s': 10,
            'mining': {'status': 'mining', 'updated_at': self.now.isoformat(),
                       'hashrate_hs': 2400, 'accepted_shares': 3}}
        self.full_sample = copy.deepcopy(self.sample)
        self.full_sample.update({
            'sound_level': 42.5,
            'accel_g': 1.01,
            'neopixel_pct': 30.0,
            'ram_used_bytes': 48000,
            'ram_total_bytes': 160000
        })

    def test_units_and_live_state(self):
        result = public_view(validate(self.sample, self.now), self.now)
        self.assertEqual(result['temperature_f'], 68)
        self.assertEqual(result['light_percent'], 10)
        self.assertEqual(result['status'], 'live')
        self.assertIsNone(result['sound_level'])
        self.assertIsNone(result['sound_db'])
        self.assertIsNone(result['accel_g'])
        self.assertIsNone(result['neopixel_pct'])
        self.assertIsNone(result['ram_percent'])
        self.assertIsNone(result['touch'])
        self.assertIsNone(result['presence'])

    def test_extended_sensors(self):
        result = public_view(validate(self.full_sample, self.now), self.now)
        self.assertEqual(result['sound_level'], 42.5)
        self.assertEqual(result['accel_g'], 1.01)
        self.assertEqual(result['neopixel_pct'], 30.0)
        self.assertEqual(result['ram_used_kb'], 46.9)
        self.assertEqual(result['ram_total_kb'], 156.2)
        self.assertEqual(result['ram_percent'], 30.0)
        self.assertEqual(result['cpu_percent'], 100.0)
        self.assertEqual(result['cpu_info'], '100% · Duino SHA-1 Mining')

    def test_sound_db_conversion(self):
        result = public_view(validate(self.full_sample, self.now), self.now)
        # 42.5 raw RMS counts against the 2**15 full-scale reference.
        self.assertEqual(result['sound_db'], -57.7)
        self.assertEqual(result['sound_db_floor'], -90.31)
        self.assertEqual(result['sound_db_meter_max'], -48.73)
        self.assertEqual(result['sound_db_bands'], [-62.35, -56.33, -50.31])

    def test_touch_pads(self):
        data = copy.deepcopy(self.full_sample)
        data['touch'] = {'a1': {'raw': 2100, 'touched': False},
                         'a4': {'raw': 3400, 'touched': False},
                         'tx': {'raw': 900, 'touched': True}}
        result = public_view(validate(data, self.now), self.now)
        self.assertEqual(result['touch']['a1']['raw'], 2100)
        self.assertEqual(result['touch']['a4']['touched'], False)
        self.assertEqual(result['touch']['tx']['touched'], True)

    def test_presence_detection(self):
        data = copy.deepcopy(self.full_sample)
        # Live-shaped readings: all three mapped items attached.
        data['touch'] = {'a1': {'raw': 391, 'touched': False},
                         'a2': {'raw': 206, 'touched': False},
                         'a4': {'raw': 260, 'touched': False},
                         'a3': {'raw': 80, 'touched': False}}
        result = public_view(validate(data, self.now), self.now)
        self.assertEqual(result['presence'], {'a1': True, 'a2': True, 'a4': True})
        self.assertEqual(result['presence_thresholds'], {'a1': 200, 'a2': 150, 'a4': 180})
        # Bare-pad readings: every mapped item reads absent.
        data['touch'] = {'a1': {'raw': 119, 'touched': False},
                         'a2': {'raw': 92, 'touched': False},
                         'a4': {'raw': 110, 'touched': False}}
        result = public_view(validate(data, self.now), self.now)
        self.assertEqual(result['presence'], {'a1': False, 'a2': False, 'a4': False})

    def test_presence_partial_and_threshold_edges(self):
        data = copy.deepcopy(self.full_sample)
        # Only a2 reported, exactly at its threshold: present, others unknown.
        data['touch'] = {'a2': {'raw': 150, 'touched': False}}
        result = public_view(validate(data, self.now), self.now)
        self.assertEqual(result['presence'], {'a1': None, 'a2': True, 'a4': None})
        # One count below each threshold: absent.
        data['touch'] = {'a1': {'raw': 199, 'touched': False},
                         'a2': {'raw': 149, 'touched': False},
                         'a4': {'raw': 179, 'touched': False}}
        result = public_view(validate(data, self.now), self.now)
        self.assertEqual(result['presence'], {'a1': False, 'a2': False, 'a4': False})

    def test_reject_bad_touch(self):
        for bad in [{'a9': {'raw': 1, 'touched': False}},
                    {'a1': {'raw': 1, 'touched': 'yes'}},
                    {'a1': {'raw': -1, 'touched': False}},
                    {'a1': {'raw': 1.5, 'touched': False}},
                    {'a1': {'raw': 1}},
                    {'a1': {'raw': 1, 'touched': False, 'extra': 2}},
                    {}]:
            data = copy.deepcopy(self.full_sample)
            data['touch'] = bad
            with self.assertRaises(ValueError): validate(data, self.now)

    def test_stale_and_disconnected_do_not_claim_live(self):
        result = public_view(validate(self.sample, self.now), self.now+timedelta(seconds=61))
        self.assertEqual(result['status'], 'stale')
        self.sample['source_connected'] = False
        self.assertEqual(public_view(validate(self.sample, self.now), self.now)['status'], 'disconnected')

    def test_reject_extra_data_and_nonfinite_readings(self):
        for field, value in [('mining_key', 'not-accepted'), ('temperature_c', float('nan')),
                             ('light_level', 331), ('sound_level', -1), ('accel_g', 105),
                             ('source_connected', 'true')]:
            data = copy.deepcopy(self.full_sample)
            data[field] = value
            with self.assertRaises(ValueError): validate(data, self.now)

    def test_reject_future_timestamp(self):
        self.sample['observed_at'] = (self.now+timedelta(minutes=6)).isoformat()
        with self.assertRaises(ValueError): validate(self.sample, self.now)


if __name__ == '__main__':
    unittest.main()
