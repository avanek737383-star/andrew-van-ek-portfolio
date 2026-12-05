/* VanEk-1.5B entry: interactive versions of the exam chart (Figure 4) and
   the four-run training-loss chart (Figure 5). Progressive enhancement —
   the static PNGs stay in the page as the no-JS fallback; when this runs,
   each is replaced by a hand-rolled inline SVG chart with a readout.
   Interaction: mouse hover shows the nearest point and clears on leave;
   touch drag shows it too, but lifting the finger leaves the marker and
   readout in place (sticky) until another point is tapped. */
(function () {
  "use strict";
  var SVGNS = "http://www.w3.org/2000/svg";

  function svgEl(name, attrs, parent) {
    var n = document.createElementNS(SVGNS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function svgText(parent, x, y, str, attrs) {
    var a = { x: x, y: y };
    for (var k in attrs) a[k] = attrs[k];
    var t = svgEl("text", a, parent);
    t.textContent = str;
    return t;
  }

  var INK = "#1a1a1a", GRID = "#e3e3e3", MUTED = "#555";

  /* ---------------- data (from the run metrics files) ---------------- */
  // Loss logged every 5 steps; arrays start at step 5.
  var LOSS_RUNS = [
    { name: "Full run (incumbent)", short: "Full run", color: "#1f77b4", width: 1.8,
      values: [1.2006, 0.7928, 0.711, 0.6377, 0.6696, 0.7156, 0.4932, 0.4779, 0.7378, 0.4274, 0.6008, 0.482, 0.7714, 0.5287, 0.5271, 0.3152, 0.4255, 0.5745, 0.4331, 0.4087, 0.4758, 0.3621, 0.5451, 0.3126, 0.441, 0.196, 0.3912, 0.3069, 0.3078, 0.3765, 0.4862, 0.1913, 0.2427, 0.33, 0.329, 0.2817, 0.4413, 0.2624, 0.5066, 0.1752, 0.3857, 0.2681, 0.1147, 0.375, 0.3738] },
    { name: "Candidate 1", short: "Candidate 1", color: "#ff7f0e", width: 1.8,
      values: [1.186, 1.0073, 0.8754, 0.6307, 1.0301, 0.7019, 0.597, 0.7717, 0.6048, 0.578, 0.7449, 0.3733, 0.367, 0.6851, 0.4413, 0.4145, 0.4605, 0.3737, 0.4508, 0.4295, 0.3521, 0.6846, 0.2749, 0.213, 0.3529, 0.434, 0.2589, 0.3511, 0.402, 0.2592, 0.2011, 0.4787, 0.4821, 0.412, 0.2627, 0.1981, 0.2435, 0.1967, 0.2724, 0.3451, 0.2043, 0.405, 0.3579, 0.3631, 0.2963, 0.4287, 0.1931, 0.2549, 0.3915] },
    { name: "Candidate 2", short: "Candidate 2", color: "#2ca02c", width: 1.8,
      values: [1.3693, 1.0263, 0.6704, 0.7832, 0.5514, 0.7747, 0.5059, 0.6929, 0.7902, 0.551, 0.5613, 0.4417, 0.7156, 0.6402, 0.5206, 0.4563, 0.3603, 0.4402, 0.2903, 0.3378, 0.2455, 0.4118, 0.3777, 0.4462, 0.3782, 0.4552, 0.3909, 0.3221, 0.2128, 0.6406, 0.3726, 0.246, 0.2907, 0.5294, 0.2738, 0.4611, 0.1873, 0.2128, 0.3801, 0.2925, 0.3684, 0.2377, 0.2948, 0.1778, 0.4519, 0.3837, 0.3628, 0.4389, 0.1737, 0.2265] },
    { name: "Candidate 3 (shipped)", short: "Candidate 3", color: "#d62728", width: 3.2,
      values: [1.0345, 0.9561, 0.8087, 0.6398, 1.2297, 0.6921, 0.6526, 0.5616, 0.5994, 0.5856, 0.4527, 0.5714, 0.627, 0.4373, 0.4824, 0.3984, 0.6812, 0.4653, 0.3924, 0.4631, 0.2526, 0.2405, 0.3575, 0.2323, 0.3482, 0.554, 0.3776, 0.2046, 0.5243, 0.3509, 0.3803, 0.3958, 0.3489, 0.6192, 0.251, 0.1243, 0.4829, 0.2857, 0.2064, 0.2852, 0.2982, 0.3238, 0.2688, 0.3776, 0.4181, 0.4635, 0.2794, 0.2497, 0.3402, 0.167, 0.1776] }
  ];
  var EXAM_SERIES = [
    { key: "exact", label: "Direct — exact match", color: "#1f77b4" },
    { key: "corr", label: "Direct — correct or partly correct", color: "#ff7f0e" },
    { key: "grounded", label: "Grounded — faithful to the passage", color: "#2ca02c" }
  ];
  var EXAM_GROUPS = [
    { name: "Full run", sub: "(incumbent)", exact: 5, partial: 6, decline: 1, wrong: 3, corr: 11, grounded: 15 },
    { name: "Candidate 1", sub: "", exact: 9, partial: 1, decline: 0, wrong: 5, corr: 10, grounded: 15 },
    { name: "Candidate 2", sub: "", exact: 13, partial: 1, decline: 0, wrong: 1, corr: 14, grounded: 15 },
    { name: "Candidate 3", sub: "(shipped)", exact: 15, partial: 0, decline: 0, wrong: 0, corr: 15, grounded: 15 }
  ];

  /* ---------------- shared helpers ---------------- */
  function makeWrap(img) {
    var wrap = document.createElement("div");
    wrap.className = "vanek-chart-wrap";
    wrap.style.cssText = "position:relative;display:block;max-width:100%;margin:0 auto;";
    img.parentNode.insertBefore(wrap, img);
    return wrap;
  }
  function makeReadout(wrap) {
    var d = document.createElement("div");
    d.className = "vanek-readout";
    d.setAttribute("aria-live", "polite");
    d.style.cssText = "position:absolute;display:none;z-index:5;pointer-events:none;" +
      "background:#161b22;color:#e6edf3;border:1px solid #30363d;border-radius:8px;" +
      "padding:8px 11px;font-size:0.82rem;line-height:1.5;text-align:left;" +
      "max-width:82%;box-shadow:0 6px 18px rgba(0,0,0,0.35);";
    wrap.appendChild(d);
    return d;
  }
  function dot(color) {
    return '<span style="display:inline-block;width:9px;height:9px;border-radius:50%;' +
      'background:' + color + ';margin-right:6px;"></span>';
  }
  function placeReadout(wrap, readout, xPx, yPx) {
    readout.style.display = "block";
    var w = readout.offsetWidth, h = readout.offsetHeight;
    var W = wrap.clientWidth, H = wrap.clientHeight;
    var left = Math.max(4, Math.min(xPx - w / 2, W - w - 4));
    var top = yPx - h - 12;
    if (top < 4) top = yPx + 16;
    if (top + h > H - 4) top = Math.max(4, H - h - 4);
    readout.style.left = left + "px";
    readout.style.top = top + "px";
  }
  function addHint(figure) {
    var p = document.createElement("p");
    p.style.cssText = "margin:8px 0 0;color:#8b949e;font-size:0.85rem;text-align:center;";
    p.textContent = "Interactive — hover, or tap and drag, to read values off this chart.";
    var cap = figure.querySelector("figcaption");
    if (cap) figure.insertBefore(p, cap); else figure.appendChild(p);
  }
  function svgPoint(svg, viewW, viewH, clientX, clientY) {
    var r = svg.getBoundingClientRect();
    return {
      x: (clientX - r.left) * viewW / r.width,
      y: (clientY - r.top) * viewH / r.height,
      px: clientX - r.left,
      py: clientY - r.top,
      rect: r
    };
  }
  function baseSvg(wrap, viewW, viewH, label) {
    var svg = svgEl("svg", {
      viewBox: "0 0 " + viewW + " " + viewH,
      role: "img",
      "aria-label": label,
      style: "display:block;width:100%;height:auto;border-radius:6px;touch-action:pan-y;"
    }, wrap);
    svgEl("rect", { x: 0, y: 0, width: viewW, height: viewH, fill: "#ffffff" }, svg);
    return svg;
  }

  /* ---------------- Figure 5: loss curves ---------------- */
  function buildLossChart(img) {
    var W = 920, H = 560, L = 64, R = 16, T = 58, B = 54;
    var PW = W - L - R, PH = H - T - B, XMAX = 260, YMAX = 1.45;
    var wrap = makeWrap(img);
    var svg = baseSvg(wrap, W, H, img.getAttribute("alt") || "Training loss curves");
    var readout = makeReadout(wrap);
    function X(step) { return L + (step / XMAX) * PW; }
    function Y(v) { return T + PH - (v / YMAX) * PH; }

    svgText(svg, W / 2, 30, "VanEk-1.5B training loss — all four runs, same recipe, from the same base model",
      { "text-anchor": "middle", "font-size": 19, fill: INK, "font-weight": 600 });
    var i, v;
    for (v = 0; v <= 1.401; v += 0.2) {
      svgEl("line", { x1: L, y1: Y(v), x2: L + PW, y2: Y(v), stroke: GRID, "stroke-width": 1 }, svg);
      svgText(svg, L - 8, Y(v) + 5, v.toFixed(1), { "text-anchor": "end", "font-size": 15, fill: MUTED });
    }
    [0, 50, 100, 150, 200, 250].forEach(function (s) {
      svgText(svg, X(s), T + PH + 22, String(s), { "text-anchor": "middle", "font-size": 15, fill: MUTED });
    });
    svgText(svg, L + PW / 2, H - 8, "training step (loss logged every 5 steps)",
      { "text-anchor": "middle", "font-size": 16, fill: INK });
    var yl = svgText(svg, 20, T + PH / 2, "loss", { "text-anchor": "middle", "font-size": 16, fill: INK });
    yl.setAttribute("transform", "rotate(-90 20 " + (T + PH / 2) + ")");
    svgEl("rect", { x: L, y: T, width: PW, height: PH, fill: "none", stroke: "#888", "stroke-width": 1 }, svg);

    LOSS_RUNS.forEach(function (run) {
      var pts = run.values.map(function (val, idx) { return X(5 + idx * 5).toFixed(1) + "," + Y(val).toFixed(1); }).join(" ");
      svgEl("polyline", { points: pts, fill: "none", stroke: run.color, "stroke-width": run.width, "stroke-linejoin": "round" }, svg);
    });

    // Legend, top-right inside the plot (as in the static figure).
    var lg = svgEl("g", {}, svg);
    var lgW = 348, lgX = L + PW - lgW - 10, lgY = T + 10;
    svgEl("rect", { x: lgX, y: lgY, width: lgW, height: 4 * 25 + 12, fill: "#ffffff", "fill-opacity": 0.92, stroke: "#bbb", "stroke-width": 1, rx: 4 }, lg);
    LOSS_RUNS.forEach(function (run, idx) {
      var y = lgY + 18 + idx * 25;
      svgEl("line", { x1: lgX + 10, y1: y - 5, x2: lgX + 40, y2: y - 5, stroke: run.color, "stroke-width": Math.max(2, run.width) }, lg);
      var fin = run.values[run.values.length - 1];
      svgText(lg, lgX + 48, y, run.name + " — final " + fin.toFixed(3), { "font-size": 15.5, fill: INK });
    });

    // Hover/touch layer: guide line + one marker per run at the snapped step.
    var guide = svgEl("line", { y1: T, y2: T + PH, stroke: "#666", "stroke-width": 1, "stroke-dasharray": "4 3", visibility: "hidden" }, svg);
    var markers = LOSS_RUNS.map(function (run) {
      return svgEl("circle", { r: 5.5, fill: run.color, stroke: "#fff", "stroke-width": 1.6, visibility: "hidden" }, svg);
    });
    var overlay = svgEl("rect", { x: L, y: T, width: PW, height: PH, fill: "transparent" }, svg);

    var sticky = false;
    function show(clientX) {
      var p = svgPoint(svg, W, H, clientX, 0);
      var dataX = (p.x - L) / PW * XMAX;
      var idx = Math.round((dataX - 5) / 5);
      idx = Math.max(0, Math.min(50, idx));
      var step = 5 + idx * 5, gx = X(step);
      guide.setAttribute("x1", gx); guide.setAttribute("x2", gx);
      guide.setAttribute("visibility", "visible");
      var rows = [], minY = Infinity;
      LOSS_RUNS.forEach(function (run, ri) {
        if (idx < run.values.length) {
          var val = run.values[idx], cy = Y(val);
          markers[ri].setAttribute("cx", gx); markers[ri].setAttribute("cy", cy);
          markers[ri].setAttribute("visibility", "visible");
          if (cy < minY) minY = cy;
          rows.push(dot(run.color) + run.short + " — " + val.toFixed(3));
        } else {
          markers[ri].setAttribute("visibility", "hidden");
        }
      });
      readout.innerHTML = "<strong>Step " + step + "</strong><br>" + rows.join("<br>");
      var scaleX = p.rect.width / W, scaleY = p.rect.height / H;
      placeReadout(wrap, readout, gx * scaleX, (minY === Infinity ? T : minY) * scaleY);
    }
    function hide() {
      readout.style.display = "none";
      guide.setAttribute("visibility", "hidden");
      markers.forEach(function (m) { m.setAttribute("visibility", "hidden"); });
    }
    overlay.addEventListener("pointermove", function (e) {
      if (e.pointerType === "mouse") sticky = false;
      show(e.clientX);
    });
    overlay.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") show(e.clientX);
    });
    overlay.addEventListener("pointerup", function (e) {
      if (e.pointerType !== "mouse") sticky = true;
    });
    overlay.addEventListener("pointercancel", function (e) {
      if (e.pointerType !== "mouse") sticky = true;
    });
    svg.addEventListener("pointerleave", function () { if (!sticky) hide(); });

    img.style.display = "none";
    addHint(img.closest("figure") || wrap.parentNode);
  }

  /* ---------------- Figure 4: exam chart ---------------- */
  function buildExamChart(img) {
    var W = 920, H = 560, L = 64, R = 16, T = 84, B = 66;
    var PW = W - L - R, PH = H - T - B, YMAX = 16.5;
    var wrap = makeWrap(img);
    var svg = baseSvg(wrap, W, H, img.getAttribute("alt") || "Held-out exam results");
    var readout = makeReadout(wrap);
    function Y(v) { return T + PH - (v / YMAX) * PH; }

    svgText(svg, W / 2, 30, "The 30-question held-out exam — four models, same questions, greedy decoding",
      { "text-anchor": "middle", "font-size": 19, fill: INK, "font-weight": 600 });
    // Legend row.
    var lx = 46;
    EXAM_SERIES.forEach(function (s) {
      svgEl("rect", { x: lx, y: 46, width: 24, height: 14, fill: s.color }, svg);
      var t = svgText(svg, lx + 31, 58, s.label, { "font-size": 15.5, fill: INK });
      lx += 31 + s.label.length * 8.3 + 30;
    });
    var v;
    for (v = 0; v <= 16; v += 2) {
      svgEl("line", { x1: L, y1: Y(v), x2: L + PW, y2: Y(v), stroke: GRID, "stroke-width": 1 }, svg);
      svgText(svg, L - 8, Y(v) + 5, String(v), { "text-anchor": "end", "font-size": 15, fill: MUTED });
    }
    var yl = svgText(svg, 20, T + PH / 2, "questions answered correctly (of 15)",
      { "text-anchor": "middle", "font-size": 16, fill: INK });
    yl.setAttribute("transform", "rotate(-90 20 " + (T + PH / 2) + ")");
    svgEl("rect", { x: L, y: T, width: PW, height: PH, fill: "none", stroke: "#888", "stroke-width": 1 }, svg);

    var groupW = PW / EXAM_GROUPS.length, barW = 52, barGap = 7;
    var bars = [];
    EXAM_GROUPS.forEach(function (g, gi) {
      var gx = L + gi * groupW + (groupW - (3 * barW + 2 * barGap)) / 2;
      EXAM_SERIES.forEach(function (s, si) {
        var val = g[s.key];
        var rect = svgEl("rect", {
          x: gx + si * (barW + barGap), y: Y(val), width: barW, height: Y(0) - Y(val),
          fill: s.color, "data-group": gi, "data-series": si
        }, svg);
        bars.push(rect);
        svgText(svg, gx + si * (barW + barGap) + barW / 2, Y(val) - 7, val + "/15",
          { "text-anchor": "middle", "font-size": 15, fill: INK });
      });
      var cx = L + gi * groupW + groupW / 2;
      svgText(svg, cx, T + PH + 24, g.name, { "text-anchor": "middle", "font-size": 16.5, fill: INK });
      if (g.sub) svgText(svg, cx, T + PH + 46, g.sub, { "text-anchor": "middle", "font-size": 15, fill: MUTED });
    });

    var sticky = false, current = null;
    function show(gi, si, rect) {
      var g = EXAM_GROUPS[gi], s = EXAM_SERIES[si];
      if (current) current.removeAttribute("stroke");
      current = rect;
      rect.setAttribute("stroke", "#111");
      rect.setAttribute("stroke-width", "2");
      readout.innerHTML =
        "<strong>" + g.name + (g.sub ? " " + g.sub : "") + "</strong><br>" +
        dot(EXAM_SERIES[0].color) + "Direct exact — " + g.exact + "/15<br>" +
        dot(EXAM_SERIES[1].color) + "Direct correct or partly — " + g.corr + "/15<br>" +
        dot(EXAM_SERIES[2].color) + "Grounded faithful — " + g.grounded + "/15<br>" +
        "Direct detail: " + g.exact + " exact · " + g.partial + " partial · " +
        g.decline + " declined · " + g.wrong + " wrong";
      var wr = wrap.getBoundingClientRect(), br = rect.getBoundingClientRect();
      placeReadout(wrap, readout, br.left - wr.left + br.width / 2, br.top - wr.top);
    }
    function hide() {
      readout.style.display = "none";
      if (current) { current.removeAttribute("stroke"); current = null; }
    }
    bars.forEach(function (rect) {
      var gi = +rect.getAttribute("data-group"), si = +rect.getAttribute("data-series");
      rect.addEventListener("pointermove", function (e) {
        if (e.pointerType === "mouse") sticky = false;
        show(gi, si, rect);
      });
      rect.addEventListener("pointerdown", function (e) {
        if (e.pointerType !== "mouse") show(gi, si, rect);
      });
      rect.addEventListener("pointerup", function (e) {
        if (e.pointerType !== "mouse") sticky = true;
      });
      rect.addEventListener("pointercancel", function (e) {
        if (e.pointerType !== "mouse") sticky = true;
      });
    });
    svg.addEventListener("pointerleave", function () { if (!sticky) hide(); });

    img.style.display = "none";
    addHint(img.closest("figure") || wrap.parentNode);
  }

  function enhance() {
    var exam = document.querySelector('img[src="images/vanek-1.5b/eval_comparison.png"]');
    if (exam) { try { buildExamChart(exam); } catch (e) { /* fallback image stays */ } }
    var loss = document.querySelector('img[src="images/vanek-1.5b/loss_curves.png"]');
    if (loss) { try { buildLossChart(loss); } catch (e) { /* fallback image stays */ } }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enhance);
  else enhance();
})();
