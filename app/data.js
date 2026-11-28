// Sensus — Indonesia in Numbers.
// Only figures from the verified BPS set in the brief. Nothing here is
// invented: the three economy series run 2015-2024 because those ten
// yearly values were supplied; every other indicator is shown with its
// two verified points only, 2023 and 2024, and labelled as such.
window.SENSUS = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],

  economy: {
    gdp: {
      title: "GDP",
      unit: "trillion IDR",
      values: [11526, 12402, 13587, 14838, 15833, 15434, 16971, 19588, 20892, 22139],
      note: "Gross domestic product, trillion IDR. 2024: IDR 22,139 trillion."
    },
    percap: {
      title: "GDP per capita",
      unit: "million IDR",
      values: [45.1, 48.0, 51.9, 56.0, 59.3, 57.3, 62.2, 71.1, 75.0, 78.6],
      note: "GDP per person, million IDR. 2024: IDR 78.6 million."
    },
    growth: {
      title: "Growth",
      unit: "percent per year",
      values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
      note: "Annual economic growth. 2020 fell to -2.07%; 2024 recovered to 5.03%."
    }
  },

  // Eight headline cards. trendYears/trendValues are the points actually
  // verified: a full decade for GDP and growth, two years for the rest.
  cards: [
    { id: "population", label: "Population", value: "281.6M", sub: "mid-2024", trendYears: [2023, 2024], trendValues: [278.7, 281.6], trendLabel: "2023–2024" },
    { id: "gdp", label: "GDP", value: "IDR 22,139tn", sub: "2024", trendYears: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024], trendValues: [11526, 12402, 13587, 14838, 15833, 15434, 16971, 19588, 20892, 22139], trendLabel: "2015–2024" },
    { id: "growth", label: "Growth", value: "5.03%", sub: "2024", trendYears: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024], trendValues: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03], trendLabel: "2015–2024" },
    { id: "inflation", label: "Inflation", value: "1.57%", sub: "Dec 2024, year on year", trendYears: [2023, 2024], trendValues: [2.61, 1.57], trendLabel: "2023–2024" },
    { id: "poverty", label: "Poverty", value: "8.57%", sub: "Sep 2024", trendYears: [2023, 2024], trendValues: [9.36, 8.57], trendLabel: "2023–2024" },
    { id: "unemployment", label: "Unemployment", value: "4.76%", sub: "Feb 2025", trendYears: [2023, 2024], trendValues: [4.82, 4.76], trendLabel: "2023–2024" },
    { id: "hdi", label: "Human Development Index", value: "75.02", sub: "2024", trendYears: [2023, 2024], trendValues: [74.39, 75.02], trendLabel: "2023–2024" },
    { id: "surplus", label: "Trade surplus", value: "US$31.0bn", sub: "2024", trendYears: [2023, 2024], trendValues: [36.9, 31.0], trendLabel: "2023–2024" }
  ],

  // tone is judged, not just direction: inflation falling is good news,
  // a shrinking surplus is not.
  latest: [
    { name: "Population", now: "281.6M", before: "278.7M", change: "+1.0%", tone: "good" },
    { name: "GDP", now: "IDR 22,139tn", before: "IDR 20,892tn", change: "+6.0%", tone: "good" },
    { name: "Growth", now: "5.03%", before: "5.05%", change: "-0.02pp", tone: "bad" },
    { name: "GDP per capita", now: "IDR 78.6M", before: "IDR 75.0M", change: "+4.8%", tone: "good" },
    { name: "Inflation", now: "1.57%", before: "2.61%", change: "-1.04pp", tone: "good" },
    { name: "Poverty", now: "8.57%", before: "9.36%", change: "-0.79pp", tone: "good" },
    { name: "Unemployment", now: "4.76%", before: "4.82%", change: "-0.06pp", tone: "good" },
    { name: "Human Development Index", now: "75.02", before: "74.39", change: "+0.63", tone: "good" },
    { name: "Trade surplus", now: "US$31.0bn", before: "US$36.9bn", change: "-US$5.9bn", tone: "bad" }
  ],

  ageGroups: [
    { range: "0–14 years", share: 24.0 },
    { range: "15–64 years", share: 68.9 },
    { range: "65+ years", share: 7.1 }
  ],

  // 2024 estimates. Shares are computed at render time from 281.6M.
  topProvinces: [
    { name: "Jawa Barat", pop: 50.3 },
    { name: "Jawa Timur", pop: 41.8 },
    { name: "Jawa Tengah", pop: 37.9 },
    { name: "Sumatera Utara", pop: 15.6 },
    { name: "Banten", pop: 12.4 },
    { name: "DKI Jakarta", pop: 10.7 }
  ],

  compare: {
    jakarta: { name: "DKI Jakarta", pop: 10.7, hdi: 84.06, poverty: 4.14 },
    papua: { name: "Highland Papua", pop: 1.5, hdi: 62.25, poverty: 34.5 }
  },

  topics: [
    { view: "overview", title: "Overview", blurb: "The country at a glance: people, output and growth." },
    { view: "economy", title: "Economy", blurb: "GDP, GDP per person and growth, 2015–2024." },
    { view: "population", title: "Population", blurb: "How many, how old, and where they live." },
    { view: "provinces", title: "Provinces", blurb: "DKI Jakarta against Highland Papua, side by side." },
    { view: "topics", title: "Topics", blurb: "This index — six ways into the almanac." },
    { view: "sources", title: "Sources", blurb: "Where every number comes from." }
  ],

  sources: [
    "BPS (Statistics Indonesia) — mid-2024 population estimate: 281.6 million.",
    "BPS — national accounts: GDP IDR 22,139 trillion and GDP per capita IDR 78.6 million, 2024.",
    "BPS — annual growth series 2015–2024, including -2.07% in 2020 and 5.03% in 2024.",
    "BPS — inflation 1.57% in December 2024 (year on year), down from 2.61% in 2023.",
    "BPS — poverty 8.57% in September 2024; unemployment 4.76% in February 2025.",
    "BPS — Human Development Index 75.02 in 2024; trade surplus US$31.0 billion in 2024.",
    "BPS — province population estimates, 2024; HDI and poverty by province, 2024."
  ]
};
