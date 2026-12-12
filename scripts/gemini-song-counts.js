(function () {
  "use strict";

  function validCount(value) {
    return Number.isInteger(value) && value >= 0;
  }

  function applyCounts(doc, counts) {
    if (!counts || !validCount(counts.created) ||
        !validCount(counts.rendered) || !validCount(counts.remaining)) {
      return false;
    }
    ["created", "rendered", "remaining"].forEach(function (key) {
      doc.querySelectorAll('[data-gemini-count="' + key + '"]').forEach(
        function (node) { node.textContent = counts[key].toLocaleString(); });
    });
    if (typeof counts.updated_at === "string" && counts.updated_at) {
      doc.querySelectorAll("[data-gemini-count-updated]").forEach(
        function (node) {
          node.textContent = "Last synced " + counts.updated_at + ".";
        });
    }
    return true;
  }

  function loadCounts() {
    if (!document.querySelector("[data-gemini-count]")) return;
    fetch("data/gemini-song-counts.json", { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("count fetch failed");
        return response.json();
      })
      .then(function (counts) { applyCounts(document, counts); })
      .catch(function () { /* Static fallback counts stay visible. */ });
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { applyCounts: applyCounts, validCount: validCount };
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadCounts);
  } else {
    loadCounts();
  }
})();
