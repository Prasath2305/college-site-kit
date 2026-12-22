// npm run shots                 tests the built site and photographs every page into shots/
// npm run shots -- campus       one page only (use home for the first page)
// npm run og                    makes the link preview image and its alt text from the home page
// Run `npm run build` first.
import { spawn } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import path from "node:path";
import sharp from "sharp";
import { openBrowser } from "./browser.mjs";

if (!existsSync(".next/BUILD_ID")) {
  console.error("Run npm run build first.");
  process.exit(1);
}
const mode = process.argv[2] === "og" ? "og" : "shots";
// Names without a slash, because Git Bash on Windows turns /campus into a file path.
const only = process.argv.slice(2).filter((a) => a !== "og").map((a) => (a === "home" ? "/" : `/${a.replace(/^\//, "")}`));

const port = await new Promise((done) => {
  const s = createServer().listen(0, () => {
    const { port } = s.address();
    s.close(() => done(port));
  });
});
const base = `http://localhost:${port}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], { stdio: "ignore" });
const stop = () => server.kill();
process.on("exit", stop);
process.on("SIGINT", () => process.exit(1));
for (let i = 0; ; i++) {
  try {
    await fetch(base);
    break;
  } catch {
    if (i > 60) {
      console.error("The built site did not start.");
      process.exit(1);
    }
    await new Promise((r) => setTimeout(r, 500));
  }
}

const routes = (dir = "src/app", at = "") =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? (/^[[_]/.test(e.name) ? [] : routes(path.join(dir, e.name), /^\(/.test(e.name) ? at : `${at}/${e.name}`)) : e.name === "page.tsx" ? [at || "/"] : [],
  );

const browser = await openBrowser();

if (mode === "og") {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: ".utility, .hero-index, .site-header nav, .menu-button { display: none !important } .hero { height: 630px !important; min-height: 0 !important; padding-bottom: 44px }" });
  await page.waitForTimeout(400);
  const shot = await page.screenshot();
  let quality = 86;
  let out;
  // WhatsApp is unreliable with large preview images, so stay under 300 KB.
  do out = await sharp(shot).jpeg({ quality, mozjpeg: true }).toBuffer();
  while (out.length > 300_000 && (quality -= 8) > 40);
  await writeFile("src/app/opengraph-image.jpg", out);
  const alt = await page.evaluate(() => document.querySelector(".scene.on img, .hero img")?.alt ?? document.title);
  await writeFile("src/app/opengraph-image.alt.txt", `${alt}\n`);
  console.log(`src/app/opengraph-image.jpg, ${Math.round(out.length / 1024)} KB. Look at it, then build again.`);
  await browser.close();
  process.exit(0);
}

const sizes = [
  { name: "phone", width: 390, height: 844, columns: 6, slice: 1700, scale: 0.62 },
  { name: "tablet", width: 820, height: 1180, columns: 4, slice: 2400, scale: 0.42 },
  { name: "laptop", width: 1366, height: 768, columns: 3, slice: 2400, scale: 0.42 },
  { name: "wide", width: 1920, height: 1080, columns: 0 },
];
await mkdir("shots", { recursive: true });
const problems = new Set();
const targets = new Map();
const every = routes();
const unknown = only.filter((r) => !every.includes(r));
if (unknown.length) {
  console.error(`No such page: ${unknown.join(", ")}. Pages: ${every.map((r) => (r === "/" ? "home" : r.slice(1))).join(", ")}`);
  process.exit(1);
}
const list = only.length ? only : every;
const jobs = list.flatMap((route) => sizes.map((size) => ({ route, size })));

async function run({ route, size }) {
  const page = await browser.newPage({ viewport: { width: size.width, height: size.height }, reducedMotion: "reduce" });
  const where = `${route} at ${size.width}`;
  page.on("pageerror", (e) => problems.add(`${where}: script error: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && m.location().url.startsWith(base) && problems.add(`${where}: console: ${m.text().slice(0, 160)}`));
  try {
    await page.goto(base + route, { waitUntil: "load" });
    const file = `shots/${size.name}-${route === "/" ? "home" : route.slice(1).replaceAll("/", "-")}`;
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${file}-first.jpg`, quality: 80, type: "jpeg" });
    // Scroll through so that every lazy photo loads.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 60));
      }
      scrollTo({ top: 0, behavior: "instant" });
      await Promise.race([
        Promise.all([...document.images].map((i) => i.complete || new Promise((r) => (i.onload = i.onerror = r)))),
        new Promise((r) => setTimeout(r, 15000)),
      ]);
    });
    const found = await page.evaluate(() => {
      const out = [];
      const wide = document.documentElement.clientWidth;
      if (document.documentElement.scrollWidth > wide + 1) {
        const who = [...document.querySelectorAll("body *")].find((e) => e.getBoundingClientRect().right > wide + 1 && getComputedStyle(e).position !== "fixed");
        out.push(`scrolls sideways${who ? `, first wide element: ${who.tagName.toLowerCase()}.${who.className}` : ""}`);
      }
      const h1 = document.querySelectorAll("h1").length;
      if (h1 !== 1) out.push(`${h1} h1 headings, should be 1`);
      for (const i of document.images) {
        if (!i.naturalWidth && i.getClientRects().length) out.push(`photo did not load: ${decodeURIComponent(i.src).slice(-70)}`);
        if (!i.hasAttribute("alt")) out.push(`photo without alt: ${i.src.slice(-60)}`);
      }
      for (const e of document.querySelectorAll("a, button, h1, h2, h3, p, li, span, b, dt, dd")) {
        if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth > 0 && getComputedStyle(e).display !== "inline" && e.closest("[inert]") === null && getComputedStyle(e).overflowX !== "visible")
          out.push(`text is cut off: "${e.textContent.trim().slice(0, 40)}"`);
        const s = parseFloat(getComputedStyle(e).fontSize);
        if (s < 13 && e.childElementCount === 0 && e.textContent.trim() && e.getClientRects().length) out.push(`text under 13px: "${e.textContent.trim().slice(0, 40)}"`);
      }
      return { out, links: [...document.querySelectorAll("a[href]")].map((a) => a.href) };
    });
    found.out.forEach((p) => problems.add(`${where}: ${p}`));
    found.links.filter((l) => l.startsWith(base)).forEach((l) => targets.set(l, route));

    if (size.columns) {
      const full = await page.screenshot({ fullPage: true, type: "jpeg", quality: 82 });
      const { width, height } = await sharp(full).metadata();
      const w = Math.round(width * size.scale);
      const h = Math.round(size.slice * size.scale);
      const count = Math.ceil(height / size.slice);
      for (let part = 0; part * size.columns < count; part++) {
        const strips = [];
        for (let i = part * size.columns; i < Math.min(count, (part + 1) * size.columns); i++) {
          const top = i * size.slice;
          const input = await sharp(full).extract({ left: 0, top, width, height: Math.min(size.slice, height - top) }).resize({ width: w }).toBuffer();
          strips.push({ input, left: (i % size.columns) * (w + 14), top: 0 });
        }
        await sharp({ create: { width: strips.length * (w + 14) - 14, height: h + 2, channels: 3, background: "#8a8a8a" } })
          .composite(strips)
          .jpeg({ quality: 82 })
          .toFile(`${file}-full${part ? part + 1 : ""}.jpg`);
      }
    }
  } catch (e) {
    problems.add(`${where}: ${e.message.split("\n")[0]}`);
  } finally {
    await page.close();
  }
}
await Promise.all(Array.from({ length: 4 }, async () => { for (let j; (j = jobs.shift()); ) await run(j); }));

/* Every internal link and every #anchor must lead somewhere. */
const html = new Map();
for (const [link, from] of targets) {
  const u = new URL(link);
  const at = u.origin + u.pathname;
  if (!html.has(at)) {
    const res = await fetch(at);
    html.set(at, res.ok ? await res.text() : null);
  }
  const body = html.get(at);
  if (body === null) problems.add(`${from}: link to missing page ${u.pathname}`);
  else if (u.hash && !body.includes(`id="${decodeURIComponent(u.hash.slice(1))}"`)) problems.add(`${from}: nothing on ${u.pathname} has the id ${u.hash}`);
}

await browser.close();
for (const p of problems) console.log(`Fix   ${p}`);
console.log(`\n${list.length} pages at ${sizes.length} sizes, ${problems.size} problems. Now look at the pictures in shots/.`);
process.exit(problems.size ? 1 : 0);
