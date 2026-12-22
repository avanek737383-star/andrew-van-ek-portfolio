// Chat/hotline launcher + VRAM-gated widget invariants (Dec 22, 2026).
// Neither launcher may ever hide, panels must open above the launcher
// row, and the gated chat must show a disabled composer with polling
// recovery instead of a hidden form.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const js = fs.readFileSync(path.join(root, 'scripts/script.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css/styles.css'), 'utf8');

// Launchers never hide; aria-expanded is retained on both toggles.
assert.ok(!/phoneToggle\.hidden = (open|true)/.test(js), 'phone launcher must never hide');
assert.ok(!/chatToggle\.hidden = (open|true)/.test(js), 'chat launcher must never hide');
assert.ok(!/chatToggle\.hidden = open \|\|/.test(js), 'no cross-hiding of the chat launcher');
assert.ok(!/phoneToggle\.hidden = open \|\|/.test(js), 'no cross-hiding of the phone launcher');
assert.ok(js.includes('phoneToggle.setAttribute("aria-expanded", String(open))'));
assert.ok(js.includes('chatToggle.setAttribute("aria-expanded", String(open))'));
// Clicking an open widget's launcher closes it (toggle on panel state).
assert.ok(js.includes('setPhoneOpen(phonePanel.hidden)'));
assert.ok(js.includes('requestChatOpen()'), 'Ask Van Ek checks availability before expanding');

// Panels offset above the launcher row on desktop and mobile; no
// panel rule may anchor at bottom: 0 and cover the launchers.
assert.ok(!/\.portfolio-(chat|phone)-panel \{[^}]*bottom: 0;/.test(css),
  'panels must not anchor at bottom: 0 over the launchers');
assert.ok(css.includes('bottom: calc(100% + 12px)'), 'desktop panels sit above the launcher row');
assert.ok(css.includes('+ 60px) !important'), 'mobile panels clear the launcher row');

// VRAM-gated widget: honest message, disabled input, polling recovery.
assert.ok(js.includes('data.reason === "vram-overflow"'));
assert.ok(js.includes("graphics memory is full"));
assert.ok(js.includes('input.disabled = assistantBusy'));
assert.ok(js.includes('assistantBusy ? 10000 : 30000'), 'faster polling while gated');
assert.ok(!js.includes('if (form) form.hidden = assistantBusy'),
  'gated chat keeps a visible disabled composer');


// Mutual exclusion at every width (Dec 22, 2026): opening one panel
// closes the other; no viewport-width gate may reintroduce coexistence.
assert.ok(!js.includes("narrowViewport"), "panels must exclude each other at every width");
assert.ok(/if \(open\) \{\s*setChatOpen\(false, false\);/.test(js), "opening hotline closes chat");
assert.ok(/if \(open\) \{\s*setPhoneOpen\(false\);/.test(js), "opening chat closes hotline");

// Availability toast first (Dec 22, 2026): small popup while checking
// or paused; full window expands only when online.
assert.ok(js.includes("portfolio-chat-toast"), "small availability toast exists");
assert.ok(js.includes("await checkAvailability()"), "fresh check before expanding");
assert.ok(js.includes('hideChatToast();'), "toast hides on expand");
assert.ok(css.includes(".portfolio-chat-toast[hidden]"), "toast hidden state styled");

// Honest naming (Dec 22, 2026): VanEk-1.5B serves chat + visitor
// hotline, so user-facing labels say Van Ek, never Nemo/Nemotron.
assert.ok(js.includes('>Ask Van Ek</span>'), 'launcher says Ask Van Ek');
assert.ok(js.includes('Talk to Van Ek'), 'hotline says Talk to Van Ek');
assert.ok(!/\bNemo\b/.test(js), 'no user-facing Nemo left in script.js');
assert.ok(!js.includes('"nemotron"'), 'stale Nemotron glossary entry removed');

console.log('PASS: launchers never hide, panels clear the launcher row, VRAM-gated chat disables its composer and polls for recovery.');
