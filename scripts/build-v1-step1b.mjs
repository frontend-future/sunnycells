/** Step 1 candidates: natural dog anatomy from a Recraft pose + cartoon style from plans/how-pump.webp.
 *  node --env-file=$HOME/.claude/credentials.env scripts/build-v1-step1b.mjs */
import { readFileSync, writeFileSync } from "fs";
const KEY = process.env.FAL_KEY; if (!KEY) throw new Error("FAL_KEY not set");
const T = "/private/tmp/claude-501/s/453722758728/scratchpad/";
const auth = { Authorization: `Key ${KEY}`, "Content-Type": "application/json" };
const pose = "data:image/png;base64," + readFileSync(T + "step1_0.png").toString("base64");
const style = "data:image/webp;base64," + readFileSync("public/quiz/fridayzoomies/plans/how-pump.webp").toString("base64");
const body = {
  prompt: "Redraw the first image's dog in the exact flat vector cartoon style of the second image: soft flat shapes with no outlines, the same border collie look, same palette, a solid warm yellow background (#F1C363), and a blue kibble bowl with a paw print like the second image's bowl. Keep the natural side-view sitting anatomy of the first image, facing left, with both front legs straight on the ground and one hind leg on the ground. Change only the pose: one hind leg lifts up and forward and its paw scratches the back of the ear, head tilted slightly into the scratch. The dog looks uncomfortable and worried from itching, with wide anxious eyes and a sweat drop. A few short motion lines by the scratching paw and one or two small white sparkles. Exactly four legs in total, natural dog anatomy, nothing extra. Remove the collar. No text, no frame.",
  image_urls: [pose, style], num_images: 4, aspect_ratio: "1:1",
};
const post = await (await fetch("https://queue.fal.run/fal-ai/nano-banana/edit", { method: "POST", headers: auth, body: JSON.stringify(body) })).json();
if (!post.status_url) throw new Error(JSON.stringify(post).slice(0, 300));
for (let i = 0; i < 120; i++) { await new Promise((s) => setTimeout(s, 2500)); const st = await (await fetch(post.status_url, { headers: auth })).json(); if (st.status === "COMPLETED") break; }
const o = await (await fetch(post.response_url, { headers: auth })).json();
for (const [i, im] of (o.images || []).entries()) writeFileSync(`${T}stepb_${i}.png`, Buffer.from(await (await fetch(im.url)).arrayBuffer()));
console.log("n", o.images?.length);
