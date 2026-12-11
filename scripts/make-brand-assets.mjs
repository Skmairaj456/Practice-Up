// Builds the site's logo files and icons from the original logo artwork.
// The artwork itself is not altered: it is only cropped, and the light
// background is made transparent so the logo sits cleanly on the page.
// Run: node scripts/make-brand-assets.mjs
import sharp from "sharp";

const SRC = "public/practice-up-logo-new.jpg"; // 1280 x 1280

async function rgba(input) {
  return sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
}

/** Light background -> transparent, using the darkest channel of each pixel. */
function knockOut({ data, info }, lo = 150, hi = 205) {
  for (let i = 0; i < data.length; i += 4) {
    const m = Math.min(data[i], data[i + 1], data[i + 2]);
    if (m >= hi) data[i + 3] = 0;
    else if (m > lo) data[i + 3] = Math.round((255 * (hi - m)) / (hi - lo));
  }
  return { data, info };
}

/** Paint a rectangle with the background colour (used to leave out a neighbouring part). */
function blank({ data, info }, x0, y0, x1, y1) {
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++) {
      const i = (y * info.width + x) * 4;
      data[i] = data[i + 1] = data[i + 2] = 255;
    }
  return { data, info };
}

async function save(raw, out, { trim = true, width } = {}) {
  let img = sharp(raw.data, { raw: raw.info }).png();
  let buf = await img.toBuffer();
  if (trim) buf = await sharp(buf).trim({ threshold: 1 }).toBuffer();
  if (width) buf = await sharp(buf).resize({ width }).toBuffer();
  await sharp(buf).png({ compressionLevel: 9 }).toFile(out);
  const m = await sharp(out).metadata();
  console.log(out, m.width, "x", m.height);
}

// 1. Full logo (mark + wordmark + tagline), transparent.
{
  const r = await rgba(await sharp(SRC).extract({ left: 340, top: 400, width: 600, height: 550 }).toBuffer());
  await save(knockOut(r), "public/logo-full.png");
}

// 2. Wordmark only ("PracticeUp"), for the header. The stethoscope's chest piece,
//    which sits just above the letters, is left out of this crop.
{
  const left = 355, top = 725;
  const r = await rgba(await sharp(SRC).extract({ left, top, width: 565, height: 165 }).toBuffer());
  blank(r, 0, 0, 755 - left, 800 - top);
  await save(knockOut(r), "public/logo-wordmark.png");
}

// 3. Mark only (the P with the stethoscope), for icons.
// The "Up" arrow starts just to the right of the chest piece; it is left out.
const markRaw = await rgba(await sharp(SRC).extract({ left: 430, top: 410, width: 370, height: 375 }).toBuffer());
blank(markRaw, 757 - 430, 725 - 410, 370, 375);
const mark = await sharp(knockOut(markRaw).data, { raw: markRaw.info }).png().trim({ threshold: 1 }).toBuffer();

async function icon(size, pad, out) {
  const inner = Math.round(size * (1 - pad * 2));
  const m = await sharp(mark).resize({ width: inner, height: inner, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#ffffff" } })
    .composite([{ input: m, gravity: "center" }])
    .png()
    .toFile(out);
  console.log(out);
}
await icon(512, 0.1, "src/app/icon.png");
await icon(180, 0.12, "src/app/apple-icon.png");
await icon(512, 0.1, "public/icon-512.png");
