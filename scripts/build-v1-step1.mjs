/** v1 "How does it work" step 1 art: the dog from plans/how-pump.webp, scratching beside a plain kibble bowl.
 *  Art only, no text (words are set in the page). node --env-file=$HOME/.claude/credentials.env scripts/build-v1-step1.mjs */
import { readFileSync, writeFileSync } from "fs";
import { execFileSync } from "child_process";
const KEY = process.env.FAL_KEY; if (!KEY) throw new Error("FAL_KEY not set");
const D = "public/quiz/fridayzoomies/plans/";
const auth = { Authorization: `Key ${KEY}`, "Content-Type": "application/json" };
const ref = "data:image/webp;base64," + readFileSync(D + "how-pump.webp").toString("base64");
const body = {
  prompt: "Redraw in the exact same flat vector cartoon style, flat shapes with no outlines, palette and look as this picture, the same black and white border collie and the same blue dog bowl with a paw print. New scene, a real dog scratching pose seen from slightly in front: the dog sits on the ground leaning back and to one side, its head thrown up and back with eyes squeezed shut and mouth open in a strained, uncomfortable grimace, and ONE hind leg lifted high with the thigh pointing forward and the hind foot hooked up behind the ear and neck, scratching hard. Both front legs are planted on the ground, one of them stretched out in front for balance. The other hind leg is folded flat on the ground under the body, mostly hidden. Exactly four legs in total, natural dog anatomy, each leg attached to the body, nothing extra. Two small sweat drops, a few short motion lines by the scratching foot, and a small red irritated patch on the neck. A bowl of dry kibble on the ground to the side. Remove the hand, the pump bottle, the oil drop and the background paw prints. Solid warm yellow background (#F1C363) with one or two small white sparkles. No outlines, no border or frame. No text.",
  image_urls: [ref], num_images: 4, aspect_ratio: "1:1",
};
const post = await (await fetch("https://queue.fal.run/fal-ai/nano-banana/edit", { method: "POST", headers: auth, body: JSON.stringify(body) })).json();
if (!post.status_url) throw new Error(JSON.stringify(post).slice(0, 300));
for (let i = 0; i < 120; i++) { await new Promise((s) => setTimeout(s, 2500)); const st = await (await fetch(post.status_url, { headers: auth })).json(); if (st.status === "COMPLETED") break; if (i === 119) throw new Error("timed out"); }
const o = await (await fetch(post.response_url, { headers: auth })).json();
const T = "/private/tmp/claude-501/s/453722758728/scratchpad/";
for (const [i, im] of (o.images || []).entries()) writeFileSync(`${T}step1_${i}.png`, Buffer.from(await (await fetch(im.url)).arrayBuffer()));
console.log("candidates:", o.images?.length);
