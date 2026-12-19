/** v1 Key Benefits picture: studio dog photo (gen-kb-dog.mjs) + the real TriPure bottle cutout, type set in real fonts.
 *  node scripts/build-v1-key-benefits.mjs  -> public/quiz/fridayzoomies/pdp-v2/key-benefits-v1.webp */
import { chromium } from "playwright";
import { readFileSync } from "fs";
import { execFileSync } from "child_process";
import { join } from "path";
const ROOT = process.cwd(), T = "/private/tmp/claude-501/s/453722758728/scratchpad/";
const b64 = (p, m) => `data:${m};base64,${readFileSync(p).toString("base64")}`;
const F = (w, n) => `@font-face{font-family:F;font-weight:${w};src:url(${b64(join(ROOT, "scripts/fz-label", n), "font/ttf")})}`;
const NAVY = "#14213D", BLUE = "#2F5FD0", SUN = "#FFC845";
const icon = (d) => `<svg viewBox="0 0 24 24" width="46" height="46" fill="none" stroke="${NAVY}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ITEMS = [
  ["Soothes itchy skin & reduces scratching", '<path d="M12 3c3 4 6 6.5 6 10.5A6 6 0 0 1 6 13.5C6 9.5 9 7 12 3z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>'],
  ["Supports a healthy inflammatory response", '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'],
  ["Natural omega oil derived from salmon, no fillers", '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19l8-8"/>'],
  ["Supports joints and a sharp mind", '<path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/>'],
  ["Softer skin and a shinier coat", '<path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M19 17l.7 1.8L21.5 19.5 19.7 20.2 19 22l-.7-1.8-1.8-.7 1.8-.7z"/>'],
];
const rows = ITEMS.map(([t, d]) => `<div class=row><span class=ic>${icon(d)}</span><span class=tx>${t}</span></div>`).join("");
const html = `<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@800&display=swap" rel="stylesheet"><style>${F(700, "Figtree-Bold.ttf")}${F(800, "Figtree-ExtraBold.ttf")}
*{margin:0;box-sizing:border-box}body{width:1000px;height:1000px;position:relative;overflow:hidden;font-family:F;background:#bfe0ea}
.photo{position:absolute;inset:0;background:url(${b64(T + "kb_pick.png", "image/png")}) -207px -120px/1600px 1600px no-repeat}
h1{position:absolute;left:0;right:0;top:46px;text-align:center;font:800 78px Outfit;color:${NAVY};letter-spacing:-.01em}
.wave{position:absolute;left:50%;top:138px;transform:translateX(-50%)}
.list{position:absolute;left:64px;top:210px;display:grid;gap:26px}
.row{display:flex;align-items:center;gap:22px}
.ic{flex:none;width:92px;height:92px;border-radius:50%;background:#eaf4fb;border:3px solid ${NAVY};display:grid;place-items:center}
.tx{width:340px;font-weight:700;font-size:35px;line-height:1.14;color:${NAVY}}
.pill{position:absolute;right:40px;top:214px;background:${SUN};color:${NAVY};font-weight:800;font-size:30px;letter-spacing:.02em;padding:13px 28px;border-radius:999px;display:flex;gap:12px;align-items:center}
.bottle{position:absolute;left:522px;top:628px;height:372px;width:auto;filter:drop-shadow(0 20px 16px rgba(20,33,61,.28))}
</style><div class=photo></div><h1>Key Benefits</h1>
<svg class=wave width="300" height="22" viewBox="0 0 300 22" fill="none" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"><path d="M4 12c12-12 24-12 36 0s24 12 36 0 24-12 36 0 24 12 36 0 24-12 36 0 24 12 36 0 24-12 36 0"/></svg>
<div class=list>${rows}</div>
<div class=pill><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="${NAVY}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>VET FORMULATED</div>
<img class=bottle src="${b64(join(ROOT, "public/quiz/fridayzoomies/oil-bottle-cutout-tripure.webp"), "image/webp")}">`;
const br = await chromium.launch();
const pg = await br.newPage({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 1.2 });
await pg.setContent(html); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(600);
await pg.screenshot({ path: T + "kbfinal.png" }); await br.close();
execFileSync("cwebp", ["-q", "90", "-quiet", T + "kbfinal.png", "-o", join(ROOT, "public/quiz/fridayzoomies/pdp-v2/key-benefits-v1.webp")]);
console.log("ok");
