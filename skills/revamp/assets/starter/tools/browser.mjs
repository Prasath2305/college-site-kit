// Opens the Chrome or Edge that is already installed, so nobody has to download a browser.
import { chromium } from "playwright-core";

export async function openBrowser() {
  for (const channel of ["chrome", "msedge", "chromium"]) {
    try {
      return await chromium.launch({ channel });
    } catch {}
  }
  console.error("No browser found. Install Google Chrome, or run: npx playwright-core install chromium");
  process.exit(1);
}
