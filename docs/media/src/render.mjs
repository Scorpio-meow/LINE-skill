import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const studio = process.env.PLAYWRIGHT_FROM;
const browserPath = process.env.BROWSER_PATH;
if (!studio || !browserPath) throw Error("Set PLAYWRIGHT_FROM (a folder with @playwright/test installed) and BROWSER_PATH (Chrome or Edge).");
const { chromium } = createRequire(path.join(studio, "package.json"))("@playwright/test");

const [outArg, ...names] = process.argv.slice(2);
if (!outArg || names.length === 0) throw Error("usage: render.mjs <outDir> <page> [page...]  (page = HTML file name without .html; the slides embed the logo PNG, so list logo first), e.g. render.mjs .. logo 01-cover 02-coverage 03-lookup 04-dry-run 05-results");
const outDir = path.resolve(outArg);
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ executablePath: browserPath, headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  for (const name of names) {
    await page.goto(pathToFileURL(path.join(dir, `${name}.html`)).href, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const out = path.resolve(outDir, `line-dev-skill-${name}.png`);
    await page.locator("#stage").screenshot({ path: out });
    console.log(out);
  }
} finally {
  await browser.close();
}
