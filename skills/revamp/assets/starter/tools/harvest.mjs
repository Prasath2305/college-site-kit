// Copies the text, photos and contact details of the college's current site into research/.
// Usage: npm run harvest -- https://college.example [--max 40] [--render] [--insecure]
//   --render    read pages with a real browser, for sites that build their pages with JavaScript
//   --insecure  carry on when the site's security certificate is broken (nothing private is sent)
import { createHash } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import * as cheerio from "cheerio";
import sharp from "sharp";
import { openBrowser } from "./browser.mjs";

const args = process.argv.slice(2);
const start = args.find((a) => /^https?:\/\//.test(a));
if (!start) {
  console.error("Give the address of the current site, for example: npm run harvest -- https://college.example");
  process.exit(1);
}
const max = args.includes("--max") ? Number(args[args.indexOf("--max") + 1]) : 40;
if (args.includes("--insecure")) process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const MAX_IMAGES = 250;
const OUT = "research";
const AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140 Safari/537.36";
const bare = (h) => h.replace(/^www\./, "");
const get = (url) => fetch(url, { headers: { "user-agent": AGENT }, redirect: "follow", signal: AbortSignal.timeout(20000) });

async function pool(items, size, work) {
  const queue = [...items.entries()];
  await Promise.all(
    Array.from({ length: size }, async () => {
      for (let next; (next = queue.shift()); ) await work(next[1], next[0]);
    }),
  );
}

const browser = args.includes("--render") ? await openBrowser() : null;
const context = browser && (await browser.newContext({ ignoreHTTPSErrors: args.includes("--insecure") }));

async function read(url) {
  if (!context) {
    const res = await get(url);
    const html = (res.headers.get("content-type") ?? "").includes("html") ? await res.text() : "";
    return { status: res.status, url: res.url, html };
  }
  const page = await context.newPage();
  try {
    const res = await page.goto(url, { waitUntil: "load", timeout: 30000 });
    await page.waitForTimeout(1500);
    return { status: res?.status() ?? 0, url: page.url(), html: await page.content() };
  } finally {
    await page.close();
  }
}

await rm(path.join(OUT, "pages"), { recursive: true, force: true });
await rm(path.join(OUT, "images"), { recursive: true, force: true });
await mkdir(path.join(OUT, "pages"), { recursive: true });
await mkdir(path.join(OUT, "images"), { recursive: true });

/* ---------- Pages ---------- */

const seen = new Set();
const pages = [];
const images = new Map(); // address -> { alt, page }
const contact = { phones: new Set(), emails: new Set(), whatsapp: new Set(), socials: new Set(), pins: new Set() };
const documents = new Set();
const problems = [];
let missingAlt = 0;
let host;

const key = (u) => {
  const x = new URL(u);
  return bare(x.host) + x.pathname.replace(/\/(index\.(html?|php))?$/i, "") + x.search;
};

function addImage(src, base, alt, page) {
  if (!src || /^data:/i.test(src)) return;
  try {
    const url = new URL(src.trim(), base);
    if (/^https?:$/.test(url.protocol) && !images.has(url.href)) images.set(url.href, { alt: (alt ?? "").trim(), page });
  } catch {}
}

const largest = (srcset) =>
  srcset
    .split(/,\s+/)
    .map((s) => s.trim().split(/\s+/))
    .sort((a, b) => parseFloat(b[1] ?? 0) - parseFloat(a[1] ?? 0))[0]?.[0];

const cssImages = (css) => [...css.matchAll(/url\(\s*['"]?([^'")]+\.(?:jpe?g|png|webp|avif)[^'")]*)['"]?\s*\)/gi)].map((m) => m[1]);

function parse({ url, html, status }) {
  const $ = cheerio.load(html);
  const slug = (new URL(url).pathname.replace(/^\/|\/$/g, "").replace(/[^a-z0-9]+/gi, "-") || "home").slice(0, 60);
  const links = [];

  if ($("[data-cfemail], a[href*='/cdn-cgi/l/email-protection']").length) problems.push(`An email address on ${url} is hidden from scripts. Read it in a browser.`);

  $("a[href]").each((_, el) => {
    const href = $(el).attr("href").trim();
    if (href.includes("/cdn-cgi/")) return;
    if (/^tel:/i.test(href)) contact.phones.add(href.slice(4).trim());
    else if (/^mailto:/i.test(href)) contact.emails.add(href.slice(7).split("?")[0]);
    else if (/wa\.me|api\.whatsapp|web\.whatsapp/i.test(href)) contact.whatsapp.add(href);
    else if (/instagram\.com|facebook\.com|youtube\.com|linkedin\.com|(\/\/|\.)x\.com|twitter\.com/i.test(href)) contact.socials.add(href);
    else {
      try {
        const to = new URL(href, url);
        to.hash = "";
        if (/\.(jpe?g|png|webp)$/i.test(to.pathname)) addImage(to.href, url, $(el).attr("title"), slug);
        else if (/\.(pdf|docx?|xlsx?|pptx?)$/i.test(to.pathname)) documents.add(to.href);
        else if (/^https?:$/.test(to.protocol) && bare(to.host) === host && !/\.(zip|mp4|mp3|xml|json|ics)$|\/wp-(admin|json|login)|\/feed\/?$/i.test(to.pathname + to.search))
          links.push(to.href);
      } catch {}
    }
  });

  $("img").each((_, el) => {
    const e = $(el);
    const set = e.attr("data-srcset") ?? e.attr("srcset");
    const src = (set && largest(set)) || e.attr("data-src") || e.attr("data-lazy-src") || e.attr("data-original") || e.attr("src");
    if (e.attr("alt") === undefined) missingAlt++;
    addImage(src, url, e.attr("alt"), slug);
  });
  $("source[srcset]").each((_, el) => addImage(largest($(el).attr("srcset")), url, "", slug));
  $("[style*='url(']").each((_, el) => cssImages($(el).attr("style")).forEach((s) => addImage(s, url, "", slug)));
  $("style").each((_, el) => cssImages($(el).html() ?? "").forEach((s) => addImage(s, url, "", slug)));
  addImage($("meta[property='og:image']").attr("content"), url, "", slug);
  const sheets = $("link[rel~='stylesheet'][href]").map((_, el) => new URL($(el).attr("href"), url).href).get();

  const title = $("title").first().text().trim();
  const description = $("meta[name='description']").attr("content") ?? "";
  const phoneReady = $("meta[name='viewport']").length > 0;
  $("script, style, noscript, svg, template").remove();
  $("h1,h2,h3,h4,h5,h6").each((_, el) => void $(el).prepend("#".repeat(Number(el.tagName[1])) + " "));
  $("br,p,div,li,tr,h1,h2,h3,h4,h5,h6,section,article,option,dt,dd").append("\n");
  $("a,span,button,label,b,strong").append(" ");
  $("td,th").append(" | ");
  const text = $("body").text().replace(/[ \t\u00a0]+/g, " ").replace(/ ?\n ?/g, "\n").replace(/\n{2,}/g, "\n").trim();
  for (const m of text.matchAll(/(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b|\b0\d{2,4}[\s-]\d{6,8}\b/g)) contact.phones.add(m[0].trim());
  for (const m of text.matchAll(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)) contact.emails.add(m[0]);
  for (const m of text.matchAll(/\b[1-9]\d{2}\s?\d{3}\b(?!\d)/g)) contact.pins.add(m[0]);
  return { slug, url, status, title, description, phoneReady, text, links, sheets };
}

let queue = [start];
let sheets = new Set();
while (queue.length && pages.length < max) {
  const batch = queue.splice(0, Math.min(5, max - pages.length));
  const found = [];
  await pool(batch, 5, async (url) => {
    if (seen.has(key(url))) return;
    seen.add(key(url));
    try {
      const got = await read(url);
      host ??= bare(new URL(got.url).host);
      seen.add(key(got.url));
      if (got.status >= 400) return void problems.push(`Broken page (${got.status}): ${url}`);
      if (!got.html) return;
      const page = parse(got);
      if (pages.some((p) => p.url === page.url)) return;
      while (pages.some((p) => p.slug === page.slug)) page.slug += "-x";
      pages.push(page);
      page.sheets.forEach((s) => sheets.add(s));
      found.push(...page.links);
    } catch (e) {
      problems.push(`Did not open: ${url} (${e.cause?.code ?? e.message})`);
    }
  });
  for (const u of found) if (!seen.has(key(u)) && !queue.some((q) => key(q) === key(u))) queue.push(u);
}
await browser?.close();

if (!pages.length) {
  console.error(`Nothing could be read from ${start}\n${problems.join("\n")}`);
  console.error("If the reason is a certificate code, add --insecure. If the site refuses automated visits, stop and ask the user for the material.");
  process.exit(1);
}

await pool([...sheets].filter((s) => bare(new URL(s).host) === host).slice(0, 30), 5, async (url) => {
  try {
    cssImages(await (await get(url)).text()).forEach((s) => addImage(s, url, "", "stylesheet"));
  } catch {}
});

for (const p of pages)
  await writeFile(path.join(OUT, "pages", `${p.slug}.md`), `Source: ${p.url}\nTitle: ${p.title}\nDescription: ${p.description}\n\n${p.text}\n`);

/* ---------- Photos ---------- */

const saved = [];
const hashes = new Set();
let heavy = 0;
const list = [...images.entries()].filter(([u]) => !/\.(svg|gif|ico)(\?|$)/i.test(u));
await pool(list.slice(0, MAX_IMAGES), 6, async ([url, info]) => {
  try {
    // WordPress lists shrunken copies such as photo-300x200.jpg. Try the original first.
    const full = url.replace(/-\d{2,4}x\d{2,4}(?=\.(?:jpe?g|png|webp))/i, "");
    let res = await get(full);
    if (!res.ok && full !== url) res = await get(url);
    if (!res.ok) return void problems.push(`Broken image (${res.status}): ${url}`);
    const data = Buffer.from(await res.arrayBuffer());
    const hash = createHash("sha1").update(data).digest("hex");
    if (hashes.has(hash)) return;
    hashes.add(hash);
    if (data.length > 1_000_000) heavy++;
    const meta = await sharp(data).metadata();
    const [width, height] = (meta.orientation ?? 1) > 4 ? [meta.height, meta.width] : [meta.width, meta.height];
    if (Math.max(width, height) < 120) return;
    const name = decodeURIComponent(path.basename(new URL(full).pathname)).replace(/\.[^.]*$/, "").replace(/[^a-z0-9]+/gi, "-").slice(0, 40);
    saved.push({ data, name, ext: meta.format === "jpeg" ? "jpg" : meta.format, width, height, alt: info.alt, page: info.page, url: full });
  } catch (e) {
    problems.push(`Image not readable: ${url} (${e.cause?.code ?? e.message.split("\n")[0]})`);
  }
});
saved.sort((a, b) => b.width * b.height - a.width * a.height);
const index = [];
for (const [i, s] of saved.entries()) {
  const { data, name, ext, ...rest } = s;
  const file = `${String(i + 1).padStart(3, "0")}-${name}.${ext}`;
  await writeFile(path.join(OUT, "images", file), data);
  index.push({ file, ...rest });
}
await writeFile(path.join(OUT, "images.json"), JSON.stringify(index, null, 1));

/* ---------- What is wrong with the current site ---------- */

const home = pages[0];
for (const w of contact.whatsapp) {
  const n = (w.match(/(?:wa\.me\/|phone=)\+?(\d+)/) ?? [])[1];
  if (n && n.length === 10) problems.push(`WhatsApp link has no 91 country code, so it probably fails: ${w}`);
}
if (!home.url.startsWith("https:")) problems.push("The site is served without https, so browsers mark it as not secure.");
if (args.includes("--insecure")) problems.push("The security certificate may be broken. Confirm in a normal browser before saying so.");
const unready = pages.filter((p) => !p.phoneReady).length;
if (unready) problems.push(`${unready} of ${pages.length} pages have no viewport tag, so phones show the shrunken desktop page.`);
if (!home.description) problems.push("The home page has no description for search results.");
if (missingAlt) problems.push(`${missingAlt} images have no alt text.`);
if (heavy) problems.push(`${heavy} images are over 1 MB each.`);

const lines = (set) => [...set].map((x) => `- ${x}`).join("\n") || "- none found";
await writeFile(
  path.join(OUT, "summary.md"),
  `# ${home.title}\n\nStart: ${home.url}\n\n## Pages (${pages.length}${queue.length ? `, ${queue.length} more not read, raise --max` : ""})\n${pages
    .map((p) => `- pages/${p.slug}.md, ${p.text.length} characters, ${p.title}`)
    .join("\n")}\n\n## Phones\n${lines(contact.phones)}\n\n## WhatsApp\n${lines(contact.whatsapp)}\n\n## Emails\n${lines(contact.emails)}\n\n## Social\n${lines(
    contact.socials,
  )}\n\n## Six-digit numbers that may be PIN codes\n${lines(contact.pins)}\n\n## Documents\n${lines(documents)}\n\n## Problems seen by the script (confirm each by hand before telling anyone)\n${lines(problems)}\n`,
);

const words = pages.reduce((n, p) => n + p.text.length, 0);
console.log(`Read ${pages.length} pages and saved ${saved.length} photos. ${saved.filter((s) => s.width >= 1600).length} are at least 1600 px wide.`);
if (list.length > MAX_IMAGES) console.log(`${list.length - MAX_IMAGES} further images were skipped.`);
if (words / pages.length < 400 && !browser) console.log("Very little text was found. The site probably needs a browser: run again with --render.");
console.log("Start with research/summary.md, then run: npm run sheets");
