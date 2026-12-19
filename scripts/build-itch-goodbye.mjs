/** Variant of pdp-v2/never-just-an-itch.webp with a new headline. Original stays untouched.
 *  node scripts/build-itch-goodbye.mjs */
import { chromium } from "playwright";
import { readFileSync } from "fs";
import { execFileSync } from "child_process";
import { join } from "path";
const ROOT = process.cwd();
const SRC = join(ROOT, "public/quiz/fridayzoomies/pdp-v2/never-just-an-itch.webp");
const OUT = join(ROOT, "public/quiz/fridayzoomies/pdp-v2/say-goodbye-itch.webp");
const TMP = "/private/tmp/claude-501/s/453722758728/scratchpad/goodbye.png";
const b64 = (p) => readFileSync(p).toString("base64");
const f = (w, n) => `@font-face{font-family:F;font-weight:${w};src:url(data:font/ttf;base64,${b64(join(ROOT, "scripts/fz-label", n))})}`;
const html = `<style>${f(500, "Figtree-Medium.ttf")}${f(800, "Figtree-ExtraBold.ttf")}
*{margin:0}body{width:1024px;height:1024px;position:relative;overflow:hidden;font-family:F}
.bg{position:absolute;inset:0;background:url(data:image/webp;base64,${b64(SRC)})}
/* cover the old headline with a stretched, blurred strip of the dark tree line above it */
.patch{position:absolute;left:0;top:60px;width:1024px;height:100px;background:url(data:image/webp;base64,${b64(SRC)}) 0 0/1024px 1024px;filter:blur(14px);transform-origin:top}
.t{position:absolute;left:0;right:0;top:72px;text-align:center;color:#fff;font-size:76px;line-height:1;white-space:nowrap}
.t b{font-weight:800;letter-spacing:.01em}
</style><div class="bg"></div><div class="patch" style="background-position:0 0;background-size:1024px 1024px;transform:scaleY(1)"></div>
<div class="t"><b>SAY GOODBYE TO</b></div>`;
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1024, height: 1024 } });
await pg.setContent(html); await pg.evaluateHandle("document.fonts.ready");
await pg.screenshot({ path: TMP }); await b.close();
execFileSync("cwebp", ["-q", "90", TMP, "-o", OUT]);
console.log("wrote", OUT);
