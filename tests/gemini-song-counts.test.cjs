const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.join(__dirname, "..");
const { applyCounts } = require("../scripts/gemini-song-counts.js");

test("Gemini song count JSON is internally consistent", () => {
  const counts = JSON.parse(
    fs.readFileSync(path.join(root, "data/gemini-song-counts.json"), "utf8"));
  for (const key of ["created", "rendered", "remaining"]) {
    assert.ok(Number.isInteger(counts[key]) && counts[key] >= 0, key);
  }
  assert.equal(counts.remaining, Math.max(counts.created - counts.rendered, 0));
  for (const route of ["score", "edm"]) {
    for (const key of ["created", "rendered", "remaining"]) {
      assert.ok(Number.isInteger(counts[route][key]) &&
        counts[route][key] >= 0, `${route}.${key}`);
    }
    assert.equal(counts[route].remaining,
      Math.max(counts[route].created - counts[route].rendered, 0));
  }
  assert.equal(counts.score.created + counts.edm.created, counts.created);
  assert.equal(counts.score.rendered + counts.edm.rendered, counts.rendered);
  assert.match(counts.updated_at, /^\d{4}-\d{2}-\d{2}T/);
});

test("project entry exposes live count hooks and loader", () => {
  const projects = fs.readFileSync(path.join(root, "projects.html"), "utf8");
  assert.match(projects, /id="gemini-song-video-pipeline-live-counts-20261211"/);
  for (const key of ["created", "rendered", "remaining",
                     "score-created", "score-rendered", "score-remaining",
                     "edm-created", "edm-rendered", "edm-remaining"]) {
    assert.match(projects, new RegExp(`data-gemini-count="${key}"`));
  }
  assert.match(projects, /scripts\/gemini-song-counts\.js/);
});

test("applyCounts updates nodes and rejects invalid data", () => {
  const nodes = {
    created: [{ textContent: "" }],
    rendered: [{ textContent: "" }],
    remaining: [{ textContent: "" }],
    "score-created": [{ textContent: "" }],
    "score-rendered": [{ textContent: "" }],
    "score-remaining": [{ textContent: "" }],
    "edm-created": [{ textContent: "" }],
    "edm-rendered": [{ textContent: "" }],
    "edm-remaining": [{ textContent: "" }],
  };
  const updated = [{ textContent: "" }];
  const doc = {
    querySelectorAll(selector) {
      if (selector === "[data-gemini-count-updated]") return updated;
      const key = selector.match(/"([\w-]+)"/)[1];
      return nodes[key];
    },
  };
  assert.equal(applyCounts(doc, {
    created: 649, rendered: 456, remaining: 193,
    score: { created: 320, rendered: 220, remaining: 100 },
    edm: { created: 329, rendered: 236, remaining: 93 },
    updated_at: "2026-12-11T23:11:56-05:00",
  }), true);
  assert.equal(nodes.created[0].textContent, "649");
  assert.equal(nodes.rendered[0].textContent, "456");
  assert.equal(nodes.remaining[0].textContent, "193");
  assert.equal(nodes["score-created"][0].textContent, "320");
  assert.equal(nodes["score-rendered"][0].textContent, "220");
  assert.equal(nodes["edm-remaining"][0].textContent, "93");
  assert.match(updated[0].textContent, /Last synced/);
  assert.equal(applyCounts(doc, { created: -1, rendered: 0, remaining: 0 }), false);
});
