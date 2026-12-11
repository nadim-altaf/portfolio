import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3100;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const OUT_DIR = path.resolve("screenshots");

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // server still booting
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const hasBuild = fs.existsSync(path.resolve(".next/BUILD_ID"));
  const nextCmd = hasBuild ? "start" : "dev";
  const server = spawn(
    process.platform === "win32" ? "npx.cmd" : "npx",
    ["next", nextCmd, "-p", String(PORT)],
    { stdio: "ignore", shell: process.platform === "win32" }
  );

  try {
    await waitForServer(BASE_URL);
    const browser = await chromium.launch();

    const viewports = [
      { name: "360", width: 360, height: 800 },
      { name: "768", width: 768, height: 1024 },
      { name: "1280", width: 1280, height: 800 },
    ];
    const themes = ["dark", "light"];

    for (const theme of themes) {
      for (const vp of viewports) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
        });
        const page = await context.newPage();

        const consoleErrors = [];
        page.on("console", (msg) => {
          if (msg.type() === "error") consoleErrors.push(msg.text());
        });
        page.on("pageerror", (err) => consoleErrors.push(err.message));

        await page.addInitScript((t) => {
          window.localStorage.setItem("theme", t);
        }, theme);

        await page.goto(BASE_URL, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);

        // trigger scroll reveal animations down the page
        const totalHeight = await page.evaluate(
          () => document.body.scrollHeight
        );
        for (let y = 0; y <= totalHeight; y += 500) {
          await page.evaluate((pos) => window.scrollTo(0, pos), y);
          await page.waitForTimeout(120);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(300);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );

        const outFile = path.join(OUT_DIR, `${theme}-${vp.name}.png`);
        await page.screenshot({ path: outFile, fullPage: true });
        console.log(
          `Saved ${path.basename(outFile)} | overflow=${overflow} | consoleErrors=${consoleErrors.length}`
        );

        await context.close();
      }
    }

    await browser.close();
  } finally {
    server.kill();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
