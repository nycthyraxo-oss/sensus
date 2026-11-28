// Sensus — the entry program (Node 22, standard library only).
// The site itself is plain static files in app/ beside this file:
// open app/index.html in a browser and it runs fully offline, no
// build step, no network. This program only hands it in: it copies
// app/ and screenshots/ into the output directory and writes
// dossier.json there, using the vendored make.fun scorer library.
// Leave vendor/makefun-frontend.ts exactly as it came from the kit:
// the scorer requires dossier.json to be byte for byte what its
// own copy of that library writes.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// The scorer's caps, as in the starter: at most 4 screenshots, each at
// most 256 KiB; app/ at most 993 files and 16 MiB in total.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
console.log("Sensus dossier written to " + outDir);
