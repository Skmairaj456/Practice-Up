// Renders the HTML mocks in scripts/screenshots/ to PNGs in public/screenshots/
// using a local Chrome in headless mode. Output is 3200 x 2000 (2x of 1600 x 1000).
//
//   node scripts/render-screenshots.mjs
//   CHROME_PATH="/path/to/chrome" node scripts/render-screenshots.mjs
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "scripts", "screenshots");
const outDir = path.join(root, "public", "screenshots");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH.");

for (const file of readdirSync(srcDir).filter((f) => f.endsWith(".html"))) {
  const out = path.join(outDir, file.replace(/\.html$/, ".png"));
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--allow-file-access-from-files",
    "--force-device-scale-factor=2",
    "--window-size=1600,1000",
    "--virtual-time-budget=3000",
    `--screenshot=${out}`,
    pathToFileURL(path.join(srcDir, file)).href,
  ], { stdio: "ignore" });
  console.log("Wrote", path.relative(root, out));
}
