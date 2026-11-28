// Sensus views — hash router, economy tabs, province compare.
// The router is the only thing that decides which section is visible;
// the compare bars and the chart tabs live here too, so main.js only
// has to build the static lists and call into this module.
(function () {
  var PAGES = ["overview", "economy", "population", "provinces", "topics", "sources"];
  var D = window.SENSUS;

  function pageFromHash() {
    var raw = (location.hash || "#overview").slice(1).toLowerCase();
    return PAGES.indexOf(raw) !== -1 ? raw : "overview";
  }

  function show(name) {
    document.querySelectorAll(".page").forEach(function (s) {
      s.classList.toggle("on", s.id === name);
    });
    document.querySelectorAll(".navlink").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-page") === name);
      if (a.getAttribute("data-page") === name) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    var titles = { overview: "Overview", economy: "Economy", population: "Population", provinces: "Provinces", topics: "Topics", sources: "Sources" };
    document.title = "Sensus — " + titles[name] + " — Indonesia in Numbers";
  }

  function initRouter() {
    window.addEventListener("hashchange", function () { show(pageFromHash()); });
    show(pageFromHash());
  }

  // Economy tabs: one chart, three series. The number format follows
  // the series — trillions get commas, per-capita one decimal, growth two.
  function formatFor(key, v) {
    if (key === "gdp") return "IDR " + Math.round(v).toLocaleString("en-US") + "tn";
    if (key === "percap") return "IDR " + v.toFixed(1) + "M";
    return v.toFixed(2) + "%";
  }

  // Axis labels stay short so they fit inside the chart ("22,139",
  // not "IDR 22,139tn"); the full value is shown top-right instead.
  function axisFor(key, v) {
    if (key === "gdp") return Math.round(v).toLocaleString("en-US");
    if (key === "percap") return v.toFixed(0);
    return v.toFixed(1) + "%";
  }

  function showSeries(key) {
    var series = D.economy[key];
    document.querySelectorAll(".tabbtn").forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-series") === key ? "true" : "false");
    });
    window.SensusCharts.line(
      document.getElementById("chart"),
      series.values, D.years,
      { title: series.title, format: function (v) { return formatFor(key, v); }, axisFormat: function (v) { return axisFor(key, v); } }
    );
    document.getElementById("chart-note").textContent =
      series.title + " · " + series.unit + " · " + series.note;
  }

  // Compare rows. Population is scaled against the larger province
  // (Jakarta = 100%); HDI and poverty are already 0–100, so the value
  // itself is the width — 84.06 really is 84.06% of the track.
  function barRow(title, sub, aLabel, aText, aWidth, bLabel, bText, bWidth, cool) {
    var row = document.createElement("div");
    row.className = "cmp";
    row.innerHTML =
      "<h3>" + title + "</h3><p class=\"cmp-sub\">" + sub + "</p>" +
      "<div class=\"pair\"><span>" + aLabel + "</span><div class=\"track\"><div class=\"fill\" style=\"width:" + aWidth + "%\"></div><b>" + aText + "</b></div></div>" +
      "<div class=\"pair\"><span>" + bLabel + "</span><div class=\"track" + (cool ? " cool" : "") + "\"><div class=\"fill\" style=\"width:" + bWidth + "%\"></div><b>" + bText + "</b></div></div>";
    return row;
  }

  function buildCompare(host, noteEl) {
    var j = D.compare.jakarta, p = D.compare.papua;
    var maxPop = Math.max(j.pop, p.pop);
    host.appendChild(barRow(
      "Population", "Million people · bars scaled against the larger province",
      j.name, j.pop.toFixed(1) + "M", (j.pop / maxPop * 100).toFixed(1),
      p.name, p.pop.toFixed(1) + "M", (p.pop / maxPop * 100).toFixed(1), true));
    host.appendChild(barRow(
      "Human Development Index", "2024 · 0–100 scale, value = bar width",
      j.name, j.hdi.toFixed(2), j.hdi.toFixed(2),
      p.name, p.hdi.toFixed(2), p.hdi.toFixed(2), true));
    host.appendChild(barRow(
      "Poverty", "September 2024 · percent of people, 0–100 scale",
      j.name, j.poverty.toFixed(2) + "%", j.poverty.toFixed(2),
      p.name, p.poverty.toFixed(1) + "%", p.poverty.toFixed(1), true));
    var ratio = (j.hdi / p.hdi).toFixed(2);
    noteEl.innerHTML = "<strong>Summary:</strong> Jakarta's HDI is <strong>" + ratio + "x</strong> Highland Papua's — " +
      j.hdi.toFixed(2) + " against " + p.hdi.toFixed(2) + " in 2024 — while poverty runs the other way, " +
      j.poverty.toFixed(2) + "% against " + p.poverty.toFixed(1) + "% in September 2024.";
  }

  window.SensusViews = { initRouter: initRouter, show: show, showSeries: showSeries, buildCompare: buildCompare };
})();
