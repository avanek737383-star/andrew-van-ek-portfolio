const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Sudoku VRAM-overflow gating audit (Andrew, December 22, 2026).
//
// Principle: a GPU-backed feature must not run when its footprint would
// overflow VRAM or degrade the experience, must run when it fits with
// headroom, and must never kill another job/model. Sharing the GPU with
// Folding@home, the website chatbot, or a render is fine when it fits;
// gate only on overflow risk, not merely because something else is running.
// The website-chat gate uses free-VRAM hysteresis (off below ~320 MiB free,
// back on above ~640 MiB free on the 4096 MiB RTX A2000).
//
// This solver is the degenerate, always-fits case: it is pure in-browser
// JavaScript (constraint checks + backtracking in scripts/sudoku.js), calls
// no model for hints, and makes no network request at all. Its server-side
// VRAM footprint is therefore 0 MiB, which fits with headroom even at
// 0 MiB free, so adding a busy gate would only block a solver that cannot
// overflow anything. The correct gate is this invariant: if a future change
// adds a server/model/GPU call, this test fails and that change must add
// real free-VRAM gating (consistent with the chat thresholds above) plus an
// honest busy state before it ships.

const root = path.join(__dirname, '..');
const solverJs = fs.readFileSync(path.join(root, 'scripts', 'sudoku.js'), 'utf8');
const solverHtml = fs.readFileSync(path.join(root, 'sudoku.html'), 'utf8');

test('sudoku solver makes no network, model, or server-GPU call', () => {
  const forbidden = [
    /\bfetch\s*\(/,
    /XMLHttpRequest/,
    /WebSocket/,
    /EventSource/,
    /sendBeacon/,
    /navigator\.gpu/,
    /ollama/i,
    /lmstudio/i,
    /\/v1\/(chat|completions|models)/,
    /:1234\b/,
  ];
  for (const pattern of forbidden) {
    assert.doesNotMatch(solverJs, pattern, `scripts/sudoku.js must stay server-free: ${pattern}`);
    assert.doesNotMatch(solverHtml, pattern, `sudoku.html must stay server-free: ${pattern}`);
  }
});

test('sudoku solver is in-browser constraint search, not a model', () => {
  assert.match(solverJs, /function solveLoop\(grid\)/);
  assert.match(solverJs, /function findNakedSingle\(grid\)/);
  assert.match(solverJs, /function findHiddenSingle\(grid\)/);
});

test('sudoku page honestly states its zero server-GPU footprint', () => {
  assert.match(solverHtml, /100% In-Browser/);
  assert.match(solverHtml, /0% Server GPU Load/);
});
