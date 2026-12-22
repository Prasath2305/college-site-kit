// npm run live -- https://name.vercel.app      checks the published site as a stranger sees it
const base = process.argv[2]?.replace(/\/$/, "");
if (!/^https:\/\//.test(base ?? "")) {
  console.error("Give the published address, for example: npm run live -- https://name.vercel.app");
  process.exit(1);
}
const bad = [];
const get = (p) => fetch(new URL(p, base), { signal: AbortSignal.timeout(30000), headers: { "user-agent": "WhatsApp/2.24" } });

const res = await get("/");
const html = await res.text();
if (new URL(res.url).host !== new URL(base).host) bad.push(`Visitors are sent to ${new URL(res.url).host}. Turn off Deployment Protection, or use the production address.`);
else if (!res.ok) bad.push(`Home page answers ${res.status}`);
else {
  const links = [...new Set([...html.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]))].filter((p) => !/^\/_next|\.\w+$/.test(p));
  for (const p of links) if (!(await get(p)).ok) bad.push(`${p} does not open`);
  if ((await get("/no-such-page-here")).status !== 404) bad.push("A wrong address should answer 404");

  const photo = html.match(/\/_next\/image\?url=[^" ]+/)?.[0].replaceAll("&amp;", "&");
  if (!photo) bad.push("No photo found on the home page");
  else if (!(await get(photo)).ok) bad.push("Photos do not load");

  const og = html.match(/property="og:image" content="([^"]+)"/)?.[1].replaceAll("&amp;", "&");
  if (!og) bad.push("No link preview image");
  else {
    if (new URL(og).host !== new URL(base).host) bad.push(`The preview image points to ${new URL(og).host}. Correct college.url in src/data/site.ts.`);
    const img = await get(og);
    const kb = Math.round((await img.arrayBuffer()).byteLength / 1024);
    if (!img.ok) bad.push("The link preview image does not load");
    else if (kb > 300) bad.push(`The link preview image is ${kb} KB. WhatsApp may skip it above 300 KB.`);
  }
  const hidden = /name="robots" content="[^"]*noindex/.test(html);
  const concept = /not the college’s official website/.test(html);
  if (hidden !== concept) bad.push("The concept note and the search engine setting disagree");
  console.log(`${links.length} pages open. ${concept ? "Marked as a concept and hidden from search engines." : "Marked as the real site and open to search engines."}`);
}
for (const b of bad) console.log(`Fix   ${b}`);
console.log(bad.length ? `${bad.length} problems.` : "The published site is fine.");
process.exitCode = bad.length ? 1 : 0;
