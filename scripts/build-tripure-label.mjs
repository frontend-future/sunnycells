/**
 * v1 only: swaps the bottle title "SALMON OIL" for "TriPure(tm) OMEGA-3 OIL" on every image the v1 page shows
 * the bottle in. Originals are never touched; each output is written next to its source as *-tripure.webp.
 * Method: find the old title by its ink, repaint the label under it (column fill from the clean label below),
 * then typeset the new title at the same width. Real type, not generated lettering.
 *   node scripts/build-tripure-label.mjs
 */
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";
import { execFileSync } from "child_process";
import { join } from "path";

const D = join(process.cwd(), "public/quiz/fridayzoomies");
const TMP = "/private/tmp/claude-501/s/453722758728/scratchpad";
// search = [x0,y0,x1,y1] box holding only the old title (above the bullets, below the wave). rot = bottle tilt in degrees.
const JOBS = [
  { f: "oil-bottle.webp", search: [224, 250, 347, 322] },
  { f: "oil-bottle-cutout.webp", search: [6, 198, 135, 268] },
  { f: "pdp-v2/guarantee-save57.webp", search: [430, 378, 560, 458] },
  { f: "pdp-v2/day-1-day-90.webp", search: [422, 648, 566, 738] },
  { f: "pdp-v2/targeted-relief.webp", rot: 8, center: [818, 594], half: [85, 52] },
  { f: "pdp-v2/only-the-best.webp", search: [618, 641, 672, 668] },
];

const b = await chromium.launch();
const pg = await b.newPage();
await pg.setContent(`<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;800&display=swap" rel="stylesheet"><canvas id=c></canvas>`);
await pg.evaluate(() => Promise.all([document.fonts.load("800 100px Outfit"), document.fonts.load("600 100px Outfit")]));
await pg.waitForTimeout(500);

for (const j of JOBS) {
  const src = join(D, j.f);
  const url = "data:image/webp;base64," + readFileSync(src).toString("base64");
  const res = await pg.evaluate(async ({ url, j }) => {
    const img = new Image(); img.src = url; await img.decode();
    const w = img.width, h = img.height, rot = (j.rot || 0) * Math.PI / 180;
    const mk = () => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
    const C = mk(); const cx = C.getContext("2d"); cx.drawImage(img, 0, 0);
    const search = j.search || [j.center[0] - j.half[0], j.center[1] - j.half[1], j.center[0] + j.half[0], j.center[1] + j.half[1]];
    const pv = j.center || [(search[0] + search[2]) / 2, (search[1] + search[3]) / 2];
    // U = the bottle rotated upright about pv
    const U = mk(); const ux = U.getContext("2d");
    ux.translate(pv[0], pv[1]); ux.rotate(-rot); ux.translate(-pv[0], -pv[1]); ux.drawImage(img, 0, 0); ux.setTransform(1, 0, 0, 1, 0, 0);
    const [sx0, sy0, sx1, sy1] = search.map(Math.round);
    const d = ux.getImageData(sx0, sy0, sx1 - sx0, sy1 - sy0), W = d.width;
    let bx0 = 1e9, by0 = 1e9, bx1 = -1, by1 = -1; const rows = [];
    for (let y = 0; y < d.height; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4, r = d.data[i], g = d.data[i + 1], bl = d.data[i + 2], a = d.data[i + 3];
      const yellow = r > 200 && g > 150 && bl < 140;
      if (a > 200 && !yellow && 0.3 * r + 0.59 * g + 0.11 * bl < 150) { bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); by0 = Math.min(by0, y); by1 = Math.max(by1, y); }
    }
    if (bx1 < 0) return { err: "no ink found" };
    // width of the SALMON row = ink in the top 55% of the block
    let tx0 = 1e9, tx1 = -1; const cut = by0 + (by1 - by0) * 0.55;
    for (let y = by0; y < cut; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4; if (d.data[i + 3] > 200 && 0.3 * d.data[i] + 0.59 * d.data[i + 1] + 0.11 * d.data[i + 2] < 150) { tx0 = Math.min(tx0, x); tx1 = Math.max(tx1, x); }
    }
    // ink colours: darkest = navy, most saturated blue = OIL
    let navy = [20, 33, 61], blue = [47, 95, 208];
    const B = { x0: sx0 + bx0, y0: sy0 + by0, x1: sx0 + bx1 + 1, y1: sy0 + by1 + 1 }, TW = tx1 - tx0 + 1;
    // repaint: per column, copy the clean label just below the block
    const pad = 3, ex0 = B.x0 - pad, ex1 = B.x1 + pad, ey0 = B.y0 - pad, ey1 = B.y1 + pad;
    const below = ux.getImageData(ex0, ey1 + 1, ex1 - ex0, 3);
    for (let x = 0; x < ex1 - ex0; x++) {
      let r = 0, g = 0, bl = 0, a = 0;
      for (let k = 0; k < 3; k++) { const i = (k * (ex1 - ex0) + x) * 4; r += below.data[i]; g += below.data[i + 1]; bl += below.data[i + 2]; a += below.data[i + 3]; }
      ux.fillStyle = `rgba(${r / 3 | 0},${g / 3 | 0},${bl / 3 | 0},${a / 765})`; ux.clearRect(ex0 + x, ey0, 1, ey1 - ey0); ux.fillRect(ex0 + x, ey0, 1, ey1 - ey0);
    }
    // typeset the new title at the old width
    const midX = sx0 + (tx0 + tx1) / 2, blockH = B.y1 - B.y0, midY = (B.y0 + B.y1) / 2;
    const font = (s, wt = 800) => `${wt} ${s}px Outfit`;
    ux.textBaseline = "alphabetic";
    const meas = (t, s, wt = 800) => { ux.font = font(s, wt); return ux.measureText(t).width; };
    // line 1: TriPure + small tm, total width = TW
    const tmW = (s) => meas("\u2122", s * 0.38, 600);
    const f1 = (() => { let lo = 4, hi = 400; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; (meas("TriPure", m, 600) + tmW(m) > TW ? hi = m : lo = m); } return lo; })();
    const f2 = (() => { let lo = 3, hi = 400; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; (meas("OMEGA-3 OIL", m) > TW * 0.94 ? hi = m : lo = m); } return lo; })();
    const cap1 = f1 * 0.71, cap2 = f2 * 0.71, gap = Math.max(2, cap1 * 0.3), H = cap1 + gap + cap2;
    const top = midY - H / 2;
    const wT = meas("TriPure", f1, 600), w1 = wT + tmW(f1), x1 = midX - w1 / 2;
    ux.fillStyle = `rgb(${navy})`; ux.font = font(f1, 600); ux.fillText("TriPure", x1, top + cap1);
    ux.font = font(f1 * 0.38, 600); ux.fillText("\u2122", x1 + wT, top + cap1 * 0.5);
    const w2 = meas("OMEGA-3 OIL", f2);
    ux.fillStyle = `rgb(${blue})`; ux.font = font(f2); ux.fillText("OMEGA-3 OIL", midX - w2 / 2, top + cap1 + gap + cap2);
    // back to the bottle's tilt, only inside the repainted block
    const out = mk(); const ox = out.getContext("2d"); ox.drawImage(img, 0, 0);
    ox.save(); ox.translate(pv[0], pv[1]); ox.rotate(rot); ox.translate(-pv[0], -pv[1]);
    ox.beginPath(); ox.rect(ex0 - 2, ey0 - 2, ex1 - ex0 + 4, ey1 - ey0 + 4); ox.clip();
    ox.clearRect(0, 0, w, h); // the clip is in rotated space: clear then redraw U inside it
    ox.drawImage(U, 0, 0); ox.restore();
    // clearRect above wiped the unclipped area only inside the clip, so the rest of out is still the original
    return { png: out.toDataURL("image/png"), box: B, TW, f1: f1 | 0, f2: f2 | 0 };
  }, { url, j });
  if (res.err) { console.log(j.f, res.err); continue; }
  const png = join(TMP, "tp.png");
  writeFileSync(png, Buffer.from(res.png.split(",")[1], "base64"));
  const out = src.replace(/\.webp$/, "-tripure.webp");
  execFileSync("cwebp", ["-q", "92", "-alpha_q", "100", "-quiet", png, "-o", out]);
  console.log(j.f, "box", JSON.stringify(res.box), "TW", res.TW, "f1", res.f1, "f2", res.f2, "->", out.split("/").pop());
}
await b.close();
