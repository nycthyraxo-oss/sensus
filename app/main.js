// Sensus boot — builds every list from window.SENSUS, then hands
// routing, tabs and the province compare to SensusViews.
(function () {
  var D = window.SENSUS;
  var TOTAL_POP = 281.6;

  function buildCards() {
    var grid = document.getElementById("cards");
    D.cards.forEach(function (c) {
      var card = document.createElement("article");
      card.className = "card";
      card.setAttribute("role", "listitem");
      var first = c.trendValues[0], last = c.trendValues[c.trendValues.length - 1];
      card.innerHTML =
        "<p class=\"card-label\">" + c.label + "</p>" +
        "<p class=\"card-value\">" + c.value + "</p>" +
        "<p class=\"card-sub\">" + c.sub + "</p>" +
        "<div class=\"trend\"></div>" +
        "<p class=\"trend-note\">Trend · " + c.trendLabel + ": " + first + " → " + last + "</p>";
      window.SensusCharts.spark(card.querySelector(".trend"), c.trendValues, c.label);
      grid.appendChild(card);
    });
  }

  function buildLatest() {
    var body = document.getElementById("latest-rows");
    D.latest.forEach(function (r) {
      var tr = document.createElement("tr");
      tr.innerHTML = "<td>" + r.name + "</td><td>" + r.now + "</td><td>" + r.before + "</td>" +
        "<td class=\"" + r.tone + "\">" + r.change + "</td>";
      body.appendChild(tr);
    });
  }

  function buildPopulation() {
    var ages = document.getElementById("ages");
    D.ageGroups.forEach(function (g) {
      var div = document.createElement("div");
      div.className = "age";
      div.innerHTML = "<strong>" + g.share.toFixed(1) + "%</strong>" +
        "<div class=\"track\"><div class=\"fill\" style=\"width:" + g.share + "%\"></div></div>" +
        "<p>Age " + g.range + " · 2024</p>";
      ages.appendChild(div);
    });
    var rows = document.getElementById("province-rows");
    D.topProvinces.forEach(function (p) {
      var share = (p.pop / TOTAL_POP * 100).toFixed(1);
      var tr = document.createElement("tr");
      tr.innerHTML = "<td>" + p.name + "</td><td>" + p.pop.toFixed(1) + "M</td><td>" + share + "%</td>";
      rows.appendChild(tr);
    });
  }

  function buildTopics() {
    var grid = document.getElementById("topics");
    D.topics.forEach(function (t) {
      var a = document.createElement("a");
      a.className = "topic";
      a.href = "#" + t.view;
      a.innerHTML = "<h3>" + t.title + "</h3><p>" + t.blurb + "</p><span class=\"go\">Open " + t.title + " →</span>";
      grid.appendChild(a);
    });
  }

  function buildSources() {
    var list = document.getElementById("sources");
    D.sources.forEach(function (s) {
      var li = document.createElement("li");
      li.textContent = s;
      list.appendChild(li);
    });
  }

  function wireTabs() {
    document.querySelectorAll(".tabbtn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.SensusViews.showSeries(btn.getAttribute("data-series"));
      });
    });
  }

  function boot() {
    window.__shotReady = false;
    buildCards();
    buildLatest();
    buildPopulation();
    buildTopics();
    buildSources();
    window.SensusViews.buildCompare(document.getElementById("compare"), document.getElementById("compare-note"));
    wireTabs();
    window.SensusViews.showSeries("gdp");
    window.SensusViews.initRouter();
    window.__shotReady = true;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
