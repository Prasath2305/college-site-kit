// npm run sheets   numbered contact sheets of every harvested photo, in research/sheets/
// npm run photos   makes public/photos/ from the list in docs/photos.json
//
// docs/photos.json is a list of:
//   { "from": "research/images/012-library.jpg", "to": "library", "why": "readers between the shelves",
//     "crop": [0, 0.1, 1, 0.8],     optional: left, top, width, height as fractions of the photo
//     "brightness": 1.05, "saturation": 1.08, "contrast": 1.06, "gamma": 1.1,     optional, keep between 0.85 and 1.2
//     "max": 2400 }                 optional: longest side in pixels
import { mkdir, readFile, readdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const escape = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

async function sheets() {
  const dir = "research/images";
  const files = (await readdir(dir)).sort();
  const out = "research/sheets";
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  const [W, H, LABEL, COLS, ROWS] = [300, 225, 34, 5, 5];
  for (let k = 0; k < files.length; k += COLS * ROWS) {
    const tiles = await Promise.all(
      files.slice(k, k + COLS * ROWS).map(async (f, i) => {
        const left = (i % COLS) * W;
        const top = Math.floor(i / COLS) * (H + LABEL);
        try {
          const file = path.join(dir, f);
          const m = await sharp(file).metadata();
          const turned = (m.orientation ?? 1) > 4;
          const size = `${turned ? m.height : m.width} x ${turned ? m.width : m.height}`;
          const input = await sharp(file).rotate().resize(W - 8, H, { fit: "contain", background: "#e4e4e4" }).flatten({ background: "#e4e4e4" }).jpeg().toBuffer();
          const label = Buffer.from(
            `<svg width="${W}" height="${LABEL}"><text x="4" y="14" font-family="Arial" font-size="13" font-weight="700">${escape(f.slice(0, 36))}</text><text x="4" y="29" font-family="Arial" font-size="12">${size}</text></svg>`,
          );
          return [{ input, left, top }, { input: label, left, top: top + H }];
        } catch {
          return [];
        }
      }),
    );
    const rows = Math.ceil(Math.min(COLS * ROWS, files.length - k) / COLS);
    const name = `${out}/sheet-${k / (COLS * ROWS) + 1}.jpg`;
    await sharp({ create: { width: COLS * W, height: rows * (H + LABEL), channels: 3, background: "#fff" } }).composite(tiles.flat()).jpeg({ quality: 82 }).toFile(name);
    console.log(name);
  }
}

async function make() {
  const plan = JSON.parse(await readFile("docs/photos.json", "utf8"));
  await mkdir("public/photos", { recursive: true });
  let bad = 0;
  await Promise.all(
    plan.map(async (p) => {
      try {
        // Turn upright first, so that crops use the photo as people see it.
        let img = sharp(await sharp(p.from).rotate().toBuffer());
        const m = await img.metadata();
        let [w, h] = [m.width, m.height];
        if (p.crop) {
          const [l, t, cw, ch] = p.crop;
          const box = { left: Math.round(l * w), top: Math.round(t * h), width: Math.round(cw * w), height: Math.round(ch * h) };
          img = sharp(await img.extract(box).toBuffer());
          [w, h] = [box.width, box.height];
        }
        const max = p.max ?? 2400;
        img = img.flatten({ background: "#fff" }).resize(max, max, { fit: "inside", withoutEnlargement: true });
        if (p.brightness || p.saturation) img = img.modulate({ brightness: p.brightness ?? 1, saturation: p.saturation ?? 1 });
        if (p.contrast) img = img.linear(p.contrast, 128 * (1 - p.contrast));
        if (p.gamma) img = img.gamma(p.gamma);
        const done = await img.jpeg({ quality: 86, mozjpeg: true }).toFile(`public/photos/${p.to}.jpg`);
        const note = w < 1600 ? "   under 1600 px wide: too small for a hero or full-width band" : "";
        console.log(`${p.to}.jpg  ${done.width} x ${done.height}  ${Math.round(done.size / 1024)} KB${note}`);
      } catch (e) {
        bad++;
        console.error(`${p.to}: ${e.message}`);
      }
    }),
  );
  process.exitCode = bad ? 1 : 0;
}

await (process.argv[2] === "sheets" ? sheets() : make());
