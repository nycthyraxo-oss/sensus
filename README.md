# sensus

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/nycthyraxo-oss/sensus/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/nycthyraxo-oss/sensus/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Sensus — Indonesia in Numbers.** A fully offline national statistics almanac for Indonesia: population 281.6 million (mid-2024), GDP IDR 22,139 trillion (2024), growth 5.03% (2024). Six views — Overview, Economy, Population, Provinces, Topics, Sources — with hand-drawn SVG charts, a visible 2024-vs-2023 figures table, and a DKI Jakarta vs Highland Papua compare with bars drawn on a true 0–100 scale.

Every figure is a verified BPS (Statistics Indonesia) figure from the brief, with its year on it. The three economy series (GDP, GDP per capita, growth) run 2015–2024 because those ten yearly values were supplied; the other indicators show only their two verified years, 2023–2024, and say so on the card — nothing is invented to fill a decade.

## Run it

```sh
cd app && python3 -m http.server 8080
# open http://localhost:8080 — or just open app/index.html directly
```

Build the submission dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Structure

- `app/index.html` — semantic HTML, six hash-routed views, skip link
- `app/style.css` — own CSS, dark navy + gold, responsive 4 → 2 → 1 columns
- `app/data.js` — all figures, verified BPS only
- `app/charts.js` — inline SVG line chart + sparklines, no libraries
- `app/views.js` — hash router, economy tabs, province compare
- `app/main.js` — wires everything up on load
- `main.ts` — copies `app/` + `screenshots/` and writes `dossier.json` via the vendored make.fun library
- `vendor/makefun-frontend.ts` — vendored scorer library, unchanged from the kit

No network requests, no CDN, no external fonts or images. Vanilla JS only, so first load stays small.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
