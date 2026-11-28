// Sensus charts — hand-drawn inline SVG, no libraries, no network.
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var GOLD = "#f6b23c";
  var GRID = "#22304a";
  var DIM = "#9aa5b6";
  var FAINT = "#66738a";

  function el(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function label(x, y, s, extra) {
    var t = el("text", { x: x, y: y, fill: DIM, "font-size": "10", "font-family": "system-ui, sans-serif" });
    if (extra) for (var k in extra) t.setAttribute(k, extra[k]);
    t.textContent = s;
    return t;
  }
  function points(values, w, h, pad) {
    var lo = Math.min.apply(null, values);
    var hi = Math.max.apply(null, values);
    var span = hi - lo || 1;
    // A little headroom so the top point never touches the frame.
    var top = hi + span * 0.15, bottom = lo - span * 0.15;
    var innerW = w - pad.l - pad.r, innerH = h - pad.t - pad.b;
    return values.map(function (v, i) {
      return [
        pad.l + (values.length === 1 ? innerW / 2 : (i / (values.length - 1)) * innerW),
        pad.t + innerH - ((v - bottom) / (top - bottom)) * innerH
      ];
    });
  }
  function pathFrom(pts) {
    return pts.map(function (p, i) { return (i === 0 ? "M " : "L ") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ");
  }

  // Full chart: axes, four gridlines, year labels, area + line + dots.
  function line(host, values, years, opts) {
    host.innerHTML = "";
    var W = 640, H = 260, pad = { l: 88, r: 16, t: 24, b: 34 };
    var pts = points(values, W, H, pad);
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", role: "img", "aria-label": opts.title + " chart, 2015 to 2024" });
    var lo = Math.min.apply(null, values), hi = Math.max.apply(null, values);
    for (var g = 0; g <= 4; g++) {
      var v = lo + (g / 4) * (hi - lo);
      var y = pad.t + (H - pad.t - pad.b) - ((v - (lo - (hi - lo) * 0.15)) / ((hi - lo) * 1.3)) * (H - pad.t - pad.b);
      svg.appendChild(el("line", { x1: pad.l, x2: W - pad.r, y1: y, y2: y, stroke: GRID, "stroke-width": 1 }));
      var axisFmt = opts.axisFormat || opts.format;
      svg.appendChild(label(pad.l - 8, y + 3, axisFmt(v), { "text-anchor": "end", "font-size": "9", fill: FAINT }));
    }
    values.forEach(function (_, i) {
      if (i % 2 === 0 || i === values.length - 1) {
        svg.appendChild(label(pts[i][0], H - 10, String(years[i]), { "text-anchor": "middle", "font-size": "9", fill: FAINT }));
      }
    });
    var d = pathFrom(pts);
    svg.appendChild(el("path", { d: d + " L " + pts[pts.length - 1][0] + " " + (H - pad.b) + " L " + pts[0][0] + " " + (H - pad.b) + " Z", fill: "rgba(246,178,60,0.10)", stroke: "none" }));
    svg.appendChild(el("path", { d: d, fill: "none", stroke: GOLD, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }));
    pts.forEach(function (p, i) {
      svg.appendChild(el("circle", { cx: p[0], cy: p[1], r: i === pts.length - 1 ? 4.5 : 2.5, fill: GOLD, stroke: "#0b0f17", "stroke-width": 1.5 }));
    });
    svg.appendChild(label(pts[pts.length - 1][0], 14, opts.format(values[values.length - 1]), { "text-anchor": "end", fill: GOLD, "font-size": "11", "font-weight": "700" }));
    host.appendChild(svg);
  }

  // Sparkline: same geometry, no axes. Works for 2 points as well as 10.
  // A flat series draws a level line in the middle instead of dividing by zero.
  function spark(host, values, labelText) {
    host.innerHTML = "";
    var W = 200, H = 52;
    var lo = Math.min.apply(null, values), hi = Math.max.apply(null, values);
    var span = hi - lo;
    var pts = values.map(function (v, i) {
      var x = 5 + (values.length === 1 ? (W - 10) / 2 : (i / (values.length - 1)) * (W - 10));
      var y = span === 0 ? H / 2 : 7 + (1 - (v - lo) / span) * (H - 14);
      return [x, y];
    });
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", height: "52", role: "img", "aria-label": labelText + " trend" });
    var d = pathFrom(pts);
    svg.appendChild(el("path", { d: d + " L " + pts[pts.length - 1][0] + " " + H + " L " + pts[0][0] + " " + H + " Z", fill: "rgba(246,178,60,0.13)", stroke: "none" }));
    svg.appendChild(el("path", { d: d, fill: "none", stroke: GOLD, "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }));
    var last = pts[pts.length - 1];
    svg.appendChild(el("circle", { cx: last[0], cy: last[1], r: 3.5, fill: GOLD }));
    host.appendChild(svg);
  }

  window.SensusCharts = { line: line, spark: spark };
})();
