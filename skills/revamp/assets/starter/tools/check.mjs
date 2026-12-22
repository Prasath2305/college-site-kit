// npm run check: finds unfinished content, missing photos, weak contrast and broken contact links in the source.
// "Fix" lines must be cleared before publishing. "Look" lines need a decision.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const fix = [];
const look = [];
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const code = walk("src").filter((f) => /\.(tsx?|css)$/.test(f)).map((f) => ({ f, t: readFileSync(f, "utf8") }));
const all = code.map((c) => c.t).join("\n");
const site = readFileSync("src/data/site.ts", "utf8");
const css = readFileSync("src/app/globals.css", "utf8");

/* Unfinished or borrowed content */
for (const { f, t } of code)
  t.split("\n").forEach((line, i) => {
    if (/TODO|lorem ipsum/i.test(line)) fix.push(`${f}:${i + 1} unfinished: ${line.trim().slice(0, 90)}`);
  });
if (!/rd national|rdcollege/i.test(existsSync("research/summary.md") ? readFileSync("research/summary.md", "utf8") : ""))
  for (const { f, t } of code)
    if (/RD National|rdcollege|RaDar|\biLand\b|7373747474|Loyola/i.test(t)) fix.push(`${f}: contains wording from another college`);

/* Photos */
const used = new Map();
for (const m of all.matchAll(/["'`]\/((?:photos\/)?[\w./-]+\.(?:jpe?g|png|webp|avif))["'`]/g)) used.set(m[1], (used.get(m[1]) ?? 0) + 1);
for (const [p, n] of used) {
  if (/TODO/.test(p)) continue;
  if (!existsSync(path.join("public", p))) fix.push(`Missing file: public/${p}`);
  else if (n > 3) look.push(`public/${p} is used ${n} times. Repeats make a site look short of material.`);
}
if (existsSync("public/photos"))
  for (const f of readdirSync("public/photos").filter((f) => /\.(jpe?g|png|webp)$/.test(f))) {
    const bytes = statSync(path.join("public/photos", f)).size;
    if (bytes > 900_000) look.push(`public/photos/${f} is ${Math.round(bytes / 1024)} KB`);
    if (!used.has(`photos/${f}`) && !all.includes(f.replace(/\.\w+$/, ""))) look.push(`public/photos/${f} is not used anywhere`);
  }
for (const f of ["src/app/icon.png", "src/app/opengraph-image.jpg", "src/app/opengraph-image.alt.txt"])
  if (!existsSync(f)) fix.push(`Missing ${f}`);

/* Contact details */
const wa = site.match(/whatsapp:\s*"([^"]*)"/)?.[1];
if (wa !== undefined && !/^91[6-9]\d{9}$/.test(wa)) fix.push(`whatsapp "${wa}" should be 91 followed by a ten-digit mobile number`);
const tel = site.match(/phoneHref:\s*"([^"]*)"/)?.[1] ?? "";
if (!/^tel:\+91\d{10}$/.test(tel)) fix.push(`phoneHref "${tel}" should look like tel:+91 and ten digits`);
const phone = site.match(/\bphone:\s*"([^"]*)"/)?.[1] ?? "";
if (phone.replace(/\D/g, "") !== tel.replace(/\D/g, "")) fix.push(`phone "${phone}" and phoneHref "${tel}" are different numbers`);

/* Concept protection */
if (/concept:\s*true/.test(site)) {
  if (!/college\.concept[\s\S]{0,40}index:\s*false/.test(all)) fix.push("layout.tsx no longer hides the concept from search engines");
  if (!/not the college’s official website/.test(all)) fix.push("Footer.tsx no longer says this is a concept");
} else look.push("concept is false: only right if the college has agreed to replace its site");

/* Colours */
const token = (n) => css.match(new RegExp(`--${n}:\\s*(#[0-9a-f]{6})`, "i"))?.[1].toLowerCase();
const light = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [light(a), light(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
if (token("ink") === "#22262b" || token("accent") === "#b9bec4") fix.push("globals.css still has the starter palette. Choose this college's colours.");
for (const [a, b, need] of [
  ["ink", "#ffffff", 7], ["ink", "accent", 4.5], ["ink", "accent-light", 4.5], ["ink", "tint", 4.5], ["ink", "mist", 7],
  ["soft", "#ffffff", 4.5], ["soft", "mist", 4.5], ["on-dark", "ink", 4.5], ["line-strong", "#ffffff", 3], ["deep", "#ffffff", 4.5],
]) {
  const [x, y] = [token(a), b.startsWith("#") ? b : token(b)];
  if (!x || !y) fix.push(`globals.css: --${x ? b : a} must be a six-digit hex colour`);
  else if (ratio(x, y) < need) fix.push(`Contrast of ${a} on ${b} is ${ratio(x, y).toFixed(1)}, needs ${need}`);
}
const theme = all.match(/themeColor:\s*"([^"]+)"/)?.[1]?.toLowerCase();
if (theme && theme !== token("ink")) fix.push(`themeColor ${theme} in layout.tsx should match --ink ${token("ink")}`);

/* Wording that every college site uses */
const tired =
  /world[- ]class|state[- ]of[- ]the[- ]art|cutting[- ]edge|holistic|nestled|vibrant|empower|unlock|unleash|bright(er)? future|shap(e|ing) (the |your )?future|centre of excellence|center of excellence|seamless|elevate|nurtur|journey|beyond the classroom|second to none|leading institution/gi;
for (const { f, t } of code)
  if (!f.endsWith(".css"))
    t.split("\n").forEach((line, i) => {
      const hit = line.match(tired);
      if (hit) look.push(`${f}:${i + 1} "${hit[0]}": fine inside a real quotation, otherwise say something specific`);
      if (/[A-Za-z,]\s?—\s?[A-Za-z]/.test(line) && !/^\s*(\/\/|\/?\*)/.test(line)) look.push(`${f}:${i + 1} long dash in the wording`);
    });

/* Written records */
for (const f of ["docs/facts.md", "docs/design.md", "docs/photos.json"]) if (!existsSync(f)) fix.push(`Missing ${f}`);

for (const l of look) console.log(`Look  ${l}`);
for (const l of fix) console.log(`Fix   ${l}`);
console.log(fix.length ? `\n${fix.length} to fix, ${look.length} to look at.` : `\nNothing to fix, ${look.length} to look at.`);
process.exitCode = fix.length ? 1 : 0;
