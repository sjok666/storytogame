// Converts raw PNG artwork into web-sized WebP files under public/art.
// Usage: node scripts/optimize-art.mjs [sourceDir=.work/art]

import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const srcDir = process.argv[2] ?? ".work/art";
const outDir = "public/art";

function targetWidth(name) {
  if (name.startsWith("portrait-")) return 512;
  if (name === "mascot") return 256;
  if (name === "hero") return 1920;
  return 1600;
}

await mkdir(outDir, { recursive: true });
const files = (await readdir(srcDir)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
if (files.length === 0) {
  console.error(`No images found in ${srcDir}`);
  process.exit(1);
}

/** Makes the near-white background connected to the image border transparent (flood fill). */
async function knockOutBackground(input, width) {
  const { data, info } = await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const isBg = (i) => data[i] > 232 && data[i + 1] > 232 && data[i + 2] > 232;
  const seen = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const p = stack.pop();
    if (seen[p]) continue;
    seen[p] = 1;
    if (!isBg(p * 4)) continue;
    data[p * 4 + 3] = 0;
    const x = p % w;
    if (x > 0) stack.push(p - 1);
    if (x < w - 1) stack.push(p + 1);
    if (p >= w) stack.push(p - w);
    if (p < w * (h - 1)) stack.push(p + w);
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } });
}

for (const file of files) {
  const name = path.parse(file).name;
  const out = path.join(outDir, `${name}.webp`);
  const src = path.join(srcDir, file);
  const pipeline =
    name === "mascot"
      ? await knockOutBackground(src, targetWidth(name))
      : sharp(src).resize({ width: targetWidth(name), withoutEnlargement: true });
  await pipeline
    .webp({ quality: name.startsWith("portrait-") || name === "mascot" ? 82 : 76, alphaQuality: 90 })
    .toFile(out);
  const { size } = await stat(out);
  console.log(`${out}  ${(size / 1024).toFixed(0)} KB`);
}
