/** v1 "Only the best" slide: reworded sub-lines. Reads only-the-best-tripure.webp (run build-tripure-label.mjs first),
 *  writes only-the-best-v1.webp. Real type over a repainted flat background.
 *    node scripts/build-only-best-copy.mjs */
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";
import { execFileSync } from "child_process";
import { join } from "path";
const D = join(process.cwd(), "public/quiz/fridayzoomies/pdp-v2");
const TMP = "/private/tmp/claude-501/s/453722758728/scratchpad/ob.png";
const font = readFileSync(join(process.cwd(), "scripts/fz-label/Figtree-Medium.ttf")).toString("base64");
// erase = [x0,y0,x1,y1] old sub-line box; cx = text centre; maxW = wrap width; top = first line's top
const EDITS = [
  { erase: [700, 400, 998, 466], cx: 847, top: 405, maxW: 300, text: "(Omega oil derived from salmon, nothing artificial)" },
  { erase: [30, 755, 335, 795], cx: 178, top: 757, maxW: 290, text: "(Just omega oil derived from salmon)" },
];
const b = await chromium.launch(); const pg = await b.newPage();
await pg.setContent(`<style>@font-face{font-family:F;font-weight:500;src:url(data:font/ttf;base64,${font})}</style><canvas></canvas>`);
await pg.evaluate(() => document.fonts.load("500 24px F"));
const url = "data:image/webp;base64," + readFileSync(join(D, "only-the-best-tripure.webp")).toString("base64");
const png = await pg.evaluate(async ({ url, EDITS }) => {
  const img = new Image(); img.src = url; await img.decode();
  const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
  const x = c.getContext("2d"); x.drawImage(img, 0, 0);
  for (const e of EDITS) {
    const [x0, y0, x1, y1] = e.erase, w = x1 - x0, h = y1 - y0;
    const d = x.getImageData(x0, y0, w, h).data;
    // text colour = average of the darkest pixels in the old line
    const px = []; for (let i = 0; i < d.length; i += 4) px.push([0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2], d[i], d[i + 1], d[i + 2]]);
    px.sort((a, b) => a[0] - b[0]); const dk = px.slice(0, 40); const col = [1, 2, 3].map((k) => Math.round(dk.reduce((s, p) => s + p[k], 0) / dk.length));
    // background = the label-free pixel row just outside the box, per column
    const bg = x.getImageData(x0, y1 + 1, w, 1).data;
    for (let i = 0; i < w; i++) { x.fillStyle = `rgb(${bg[i * 4]},${bg[i * 4 + 1]},${bg[i * 4 + 2]})`; x.fillRect(x0 + i, y0, 1, h); }
    const fs = 24; x.font = `500 ${fs}px F`; x.fillStyle = `rgb(${col})`; x.textAlign = "center";
    const words = e.text.split(" "); const lines = []; let cur = "";
    for (const wd of words) { const t = cur ? cur + " " + wd : wd; if (x.measureText(t).width > e.maxW && cur) { lines.push(cur); cur = wd; } else cur = t; }
    lines.push(cur);
    lines.forEach((l, i) => x.fillText(l, e.cx, e.top + fs * 0.9 + i * fs * 1.2));
  }
  return c.toDataURL("image/png");
}, { url, EDITS });
writeFileSync(TMP, Buffer.from(png.split(",")[1], "base64"));
execFileSync("cwebp", ["-q", "92", "-quiet", TMP, "-o", join(D, "only-the-best-v1.webp")]);
await b.close(); console.log("ok");
