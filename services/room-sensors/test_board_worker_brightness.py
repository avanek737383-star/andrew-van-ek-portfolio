import ast, math
src = open(__file__.rsplit('/',1)[0]+'/windows/board_worker.py').read()
tree = ast.parse(src)
fn = [n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == 'update_brightness_state'][0]
ns = {'math': math}
exec(compile(ast.Module([fn], []), 'worker', 'exec'), ns)
f = ns['update_brightness_state']

def fresh():
    return {'smoothed': None, 'latch_on': False, 'target': 0.0, 'factor': 0.0,
            'effective': 0.0, 'dim_on': False, 'dim_timer': 0.0, 'dim_age': 0.0,
            'blank_timer': 0.0, 'pulse_phase': 0.0}

def run(state, level, seconds, switch=True, brightness=0.0):
    t = 0.0
    for _ in range(int(seconds * 10)):
        # alternate 1/0 like live gaming readings when level==0.8
        raw = (1 if int(t * 10) % 5 else 0) if level == 0.8 else level
        cur = state['target'] if brightness is None else brightness
        out = f(state, raw, switch, cur, 0.1)
        t += 0.1
    return out

# True darkness: never pulses
s = fresh(); run(s, 0, 60); assert not s['dim_on'] and s['target'] == 0, s
# Gaming dim (mostly 1s): enters pulse within ~15s, breathing range
s = fresh(); run(s, 0.8, 20); assert s['dim_on'], s
vals = [f(s, 1, True, s['target'], 0.1) for _ in range(100)]
assert min(vals) >= 0.025 and max(vals) <= 0.125 and max(vals) - min(vals) > 0.05, (min(vals), max(vals))
print('pulse range', round(min(vals),3), round(max(vals),3))
# Self-illumination holding raw at 2 in true dark: blank check exits
s['dim_age'] = 599.0
run(s, 0, 20, brightness=None)  # ambient truly 0 during blank
assert not s['dim_on'], s
# Blank check with ambient still present resumes
s = fresh(); run(s, 0.8, 20); assert s['dim_on']
s['dim_age'] = 599.0; run(s, 1, 20, brightness=None); assert s['dim_on'], s
# Bright room: normal latch, no dim
s = fresh(); run(s, 40, 5); assert s['latch_on'] and not s['dim_on'] and s['target'] > 0.5, s
# Inverse switch: no dim pulse
s = fresh(); run(s, 0.8, 20, switch=False); assert not s['dim_on'], s
# Brief blip does not enter
s = fresh(); run(s, 1, 3); run(s, 0, 10); assert not s['dim_on'], s
print('ALL PASS')
