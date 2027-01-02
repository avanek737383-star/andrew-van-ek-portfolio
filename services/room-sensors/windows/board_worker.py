"""CircuitPython DUCO worker with smooth circulating RGB NeoPixels & multi-sensor telemetry."""
import time
import math
import hashlib
import binascii
import gc
import microcontroller
import usb_cdc
from adafruit_circuitplayground import cp

try:
    import supervisor
    supervisor.runtime.rgb_status_brightness = 0
except Exception:
    pass

# Capacitive touch pads (A1-A6, TX), sampled alongside the onboard sensors.
# Sampling is best-effort: a pad that cannot be created or read reports raw 0
# and must never stop hashing.
touch_pins = []
touch_pads = []
try:
    import board
    import touchio
    touch_pins = [board.A1, board.A2, board.A3, board.A4,
                  board.A5, board.A6, board.TX]
except Exception:
    touch_pins = []


def make_touch_pad(pin):
    # Creation calibrates against whatever is clipped on; a big noisy
    # conductor (a PC chassis, a headphone jack) can make the first
    # attempt fail. Retry a few times, and emit_sensors retries again
    # on later frames, so one bad calibration never sticks at raw 0
    # until the next replug (seen on A2, December 18, 2026).
    for _attempt in range(3):
        try:
            return touchio.TouchIn(pin)
        except Exception:
            time.sleep(0.05)
    return None


for _pin in touch_pins:
    touch_pads.append(make_touch_pad(_pin))
while len(touch_pads) < 7:
    touch_pads.append(None)

port = usb_cdc.console
port.timeout = 0.1
try:
    port.write_timeout = 0.2
except AttributeError:
    pass

uid = 'DUCOID' + binascii.hexlify(microcontroller.cpu.uid[:8]).decode().upper()


def wheel(pos):
    pos = int(pos) % 256
    if pos < 85:
        return (int(255 - pos * 3), int(pos * 3), 0)
    elif pos < 170:
        pos -= 85
        return (0, int(255 - pos * 3), int(pos * 3))
    else:
        pos -= 170
        return (int(pos * 3), 0, int(255 - pos * 3))


target_brightness = 0.0
current_brightness = 0.0
rainbow_pos = 0.0
last_anim = time.monotonic()
last_light_sample = -10.0
last_sensor_emit = -10.0
pixel_pct = 0.0
cached_celsius = 22.0
cached_level = 0
pixels_off = False
# Auto-brightness controller state (see update_brightness_state).
brightness_state = {'smoothed': None, 'latch_on': False,
                    'target': 0.0, 'factor': 0.0, 'effective': 0.0,
                    'dim_on': False, 'dim_timer': 0.0, 'dim_age': 0.0,
                    'blank_timer': 0.0, 'pulse_phase': 0.0}

cp.pixels.brightness = current_brightness
for i in range(10):
    cp.pixels[i] = wheel(i * 25.6)
cp.pixels.show()
cp.red_led = False


def update_brightness_state(state, raw_level, switch_on,
                            current_brightness, dt_sample):
    """Map one raw light sample to a steady target brightness.

    December 19, 2026: the December 18 responsiveness fix (10 Hz raw
    sampling, tau 0.35 s fade, curve stretched to full by level ~52)
    made the ring oscillate in a dark early-morning room. The raw
    phototransistor count was fed straight into a curve that is
    steepest exactly at the dark end (level 1 = off, level 2 = 7%
    brightness, level 6 = 18%), so sensor noise, a barely-lit room
    hovering at a few counts, and light from the ring itself
    reflecting back into the sensor all became visible breathing.
    Four stacked guards now keep it steady without giving back the
    responsiveness Andrew asked for:

    1. Sensor smoothing: an exponential average (tau 1 s) over the
       10 Hz samples, so one-count noise and single spikes barely
       move the estimate, while a real lights-on step still crosses
       the turn-on threshold in a fraction of a second.
    2. Self-illumination compensation: the ring sits on the same
       board as the sensor, so an estimate of its own contribution
       (16 counts at full brightness) is subtracted before deciding.
       The ring can no longer hold itself on in a dark room, and in
       inverse (night-light) mode it cannot chase its own light
       down and back up.
    3. Low-end hysteresis latch: in direct mode the ring stays off
       until the compensated level rises above 6, and once on stays
       on until it falls below 3. A room hovering between 3 and 6
       keeps whatever state it already had instead of toggling.
       The curve is re-anchored at the off threshold (full by ~52,
       as before), so just above 3 the glow is barely-there and
       there is no jump at either edge of the latch.
    4. Target deadband: target changes under 0.02 brightness are
       ignored (off and on transitions always pass), so slow drift
       around a level does not hunt.

    The slide switch still inverts the response for night-light
    mode; the latch and compensation apply before inversion, which
    is what steadies that mode too. Returns the target brightness
    and records the accepted factor/effective level in `state`.

    January 1, 2027 dim-gaming pulse: downstairs with Austin gaming
    and the lights on, the sensor read only 0-1 counts (10:02 PM
    live sample: level 1, ring 0%) -- real occupied-room light, but
    far below the >6 latch, so the ring sat dark. True 4 AM
    darkness reads a sustained 0. A sustained smoothed level of
    0.65+ for 10 s (mostly 1s with occasional 0s) now enters a
    gentle breathing pulse (3-12% brightness, ~4.5 s period)
    instead of nothing. Because the ring's own light can feed the
    sensor at these counts, every 10 minutes the pulse blanks for
    3 s and re-measures true ambient: below 0.35 it exits (real
    darkness), otherwise it resumes. It also exits after 30 s of
    sustained near-zero, and brighter rooms hand over to the
    normal latch/curve above.
    """
    if state['smoothed'] is None:
        state['smoothed'] = float(raw_level)
    else:
        dt = min(max(dt_sample, 0.0), 0.5)
        alpha = 1.0 - math.exp(-dt / 1.0)
        state['smoothed'] += (raw_level - state['smoothed']) * alpha

    effective = state['smoothed'] - 16.0 * current_brightness
    if effective < 0.0:
        effective = 0.0
    state['effective'] = effective

    if state['latch_on']:
        if effective < 3.0:
            state['latch_on'] = False
    elif effective > 6.0:
        state['latch_on'] = True

    if state['latch_on']:
        norm = min(1.0, max(0.0, (effective - 3.0) / 49.0))
        factor = math.pow(norm, 0.75)
    else:
        factor = 0.0

    # Dim-gaming pulse (direct mode only; see docstring). Timers use
    # the clamped sample dt so a stalled loop cannot fast-forward.
    dt = min(max(dt_sample, 0.0), 0.5)
    dim_target = None
    if not switch_on or state['latch_on']:
        state['dim_on'] = False
        state['dim_timer'] = 0.0
        state['blank_timer'] = 0.0
    elif not state['dim_on']:
        if state['smoothed'] >= 0.65:
            state['dim_timer'] += dt
            if state['dim_timer'] >= 10.0:
                state['dim_on'] = True
                state['dim_timer'] = 0.0
                state['dim_age'] = 0.0
                state['blank_timer'] = 0.0
        else:
            state['dim_timer'] = 0.0
    if state['dim_on']:
        state['pulse_phase'] += dt
        if state['blank_timer'] > 0.0:
            # Periodic true-ambient re-check with the ring blanked.
            state['blank_timer'] -= dt
            dim_target = 0.0
            if state['blank_timer'] <= 0.0:
                if state['smoothed'] < 0.35:
                    state['dim_on'] = False
                    state['dim_timer'] = 0.0
                else:
                    state['dim_age'] = 0.0
        elif state['smoothed'] <= 0.1:
            state['dim_timer'] += dt
            dim_target = 0.0
            if state['dim_timer'] >= 30.0:
                state['dim_on'] = False
                state['dim_timer'] = 0.0
        else:
            state['dim_timer'] = 0.0
            state['dim_age'] += dt
            if state['dim_age'] >= 600.0:
                state['blank_timer'] = 3.0
                dim_target = 0.0
            else:
                dim_target = 0.075 + 0.045 * math.sin(
                    2.0 * math.pi * state['pulse_phase'] / 4.5)

    if dim_target is not None:
        # Pulse/blank targets bypass the deadband: the breathing
        # itself is the point, and blanking must actually blank.
        state['target'] = dim_target
        state['factor'] = dim_target
        return state['target']

    if not switch_on:
        factor = 1.0 - factor

    if factor <= 0.005:
        new_target = 0.0
    else:
        # Scale target brightness from subtle glow up to 0.95.
        new_target = 0.02 + factor * 0.93

    if (new_target == 0.0 or state['target'] == 0.0
            or abs(new_target - state['target']) >= 0.02):
        state['target'] = new_target
        state['factor'] = factor
    return state['target']


def update_pixels():
    global last_anim, last_light_sample, rainbow_pos, target_brightness, current_brightness, pixel_pct, cached_level, pixels_off
    now = time.monotonic()
    dt = now - last_anim
    if dt < 0.035:
        return
    last_anim = now

    # Sample room light 10x/sec so ambient changes register immediately
    # (Dec 18, 2026: 0.3s sampling + slow fade felt unresponsive). The
    # controller smooths/hystereses those samples (Dec 19, 2026) so
    # fast sampling no longer means fast visible hunting.
    if now - last_light_sample > 0.1:
        dt_sample = now - last_light_sample
        last_light_sample = now
        try:
            cached_level = cp.light
            target_brightness = update_brightness_state(
                brightness_state, cached_level, cp.switch,
                current_brightness, dt_sample)
            pixel_pct = brightness_state['factor'] * 100.0
        except Exception:
            pass

    # Time-based exponential fade. Big genuine changes (lights on/off)
    # keep the responsive tau ~0.35s from Dec 18; small adjustments
    # fade at tau ~1.2s so residual drift is not visible breathing.
    if abs(target_brightness - current_brightness) > 0.15:
        tau = 0.35
    else:
        tau = 1.2
    alpha = 1.0 - math.exp(-dt / tau)
    current_brightness += (target_brightness - current_brightness) * alpha
    if abs(target_brightness - current_brightness) < 0.003:
        current_brightness = target_brightness

    # Snap cleanly to completely OFF when in pitch darkness, once:
    # re-showing black every frame only steals hashing time.
    if current_brightness < 0.005 and target_brightness == 0.0:
        current_brightness = 0.0
        if not pixels_off:
            pixels_off = True
            cp.pixels.brightness = 0.0
            cp.pixels.fill((0, 0, 0))
            cp.pixels.show()
        return
    pixels_off = False

    # Gently circulating rainbow
    rainbow_pos = (rainbow_pos + 1.2) % 256.0

    cp.pixels.brightness = current_brightness
    for i in range(10):
        cp.pixels[i] = wheel((i * 25.6 + rainbow_pos) % 256.0)
    cp.pixels.show()

def emit_sensors():
    global last_sensor_emit, cached_celsius, cached_level
    now = time.monotonic()
    if now - last_sensor_emit < 10:
        return
    last_sensor_emit = now
    try:
        cached_celsius = cp.temperature
        sound = cp.sound_level
        ax, ay, az = cp.acceleration
        accel_g = math.sqrt(ax * ax + ay * ay + az * az) / 9.80665

        ram_used = gc.mem_alloc()
        ram_total = ram_used + gc.mem_free()

        touch_fields = []
        for index, pad in enumerate(touch_pads):
            if pad is None and index < len(touch_pins):
                pad = make_touch_pad(touch_pins[index])
                touch_pads[index] = pad
            if pad is None:
                touch_fields.append('0,0')
            else:
                try:
                    touch_fields.append('{:d},{:d}'.format(
                        int(pad.raw_value), 1 if pad.value else 0))
                except Exception:
                    touch_fields.append('0,0')

        if -40 <= cached_celsius <= 125 and 0 <= cached_level <= 330:
            line = 'SENSOR,{:.3f},{},{:.1f},{:.1f},{:.2f},{:.1f},{},{},{}\n'.format(
                cached_celsius, cached_level, now, sound, accel_g, pixel_pct, ram_used, ram_total,
                ','.join(touch_fields)
            )
            port.write(line.encode())
    except (OSError, RuntimeError, ValueError):
        # A disconnected USB host or unavailable sensor must not stop hashing.
        pass


port.write(b'\n')
buffer = b''
while True:
    update_pixels()
    emit_sensors()
    chunk = port.read(128)
    if not chunk:
        time.sleep(0.01)
        continue
    buffer += chunk
    if len(buffer) > 256:
        buffer = b''
        continue
    if buffer.count(b',') < 3:
        continue
    fields = buffer.split(b',', 3)
    buffer = fields[3]
    try:
        previous = fields[0]
        target = binascii.unhexlify(fields[1])
        difficulty = int(fields[2])
        if len(previous) != 40 or len(target) != 20 or not 0 <= difficulty <= 100000:
            raise ValueError('Invalid job')
        start = time.monotonic_ns()
        answer = -1
        for nonce in range(difficulty * 100 + 1):
            if hashlib.new('sha1', previous + str(nonce).encode()).digest() == target:
                answer = nonce
                break
            if nonce and nonce % 64 == 0:
                update_pixels()
                emit_sensors()
        elapsed = max(1, (time.monotonic_ns() - start) // 1000)
        if answer < 0:
            raise ValueError('No solution')
        port.write(('{:b},{:b},{}\n'.format(answer, elapsed, uid)).encode())
    except (ValueError, RuntimeError) as error:
        port.write(('ERROR,' + str(error) + '\n').encode())
