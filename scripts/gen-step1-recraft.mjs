/** Step 1 candidates from Recraft (vector style), fresh pose. node --env-file=$HOME/.claude/credentials.env scripts/gen-step1-recraft.mjs */
import { writeFileSync } from "fs";
const KEY = process.env.FAL_KEY; if (!KEY) throw new Error("FAL_KEY not set");
const auth = { Authorization: `Key ${KEY}`, "Content-Type": "application/json" };
const T = "/private/tmp/claude-501/s/453722758728/scratchpad/";
const prompt = "Flat vector cartoon illustration, friendly children's book style, clean shapes. A black and white border collie sitting on the ground in side view facing left, scratching the back of its ear with its hind paw, the classic dog scratching posture, natural dog anatomy with exactly four legs. The dog looks uncomfortable and worried from itching, with wide anxious eyes and one small sweat drop. A small bowl of dry kibble on the ground beside it. Plain solid warm yellow background, a couple of small white sparkles. No text.";
const one = async (i) => {
  const post = await (await fetch("https://queue.fal.run/fal-ai/recraft/v3/text-to-image", { method: "POST", headers: auth, body: JSON.stringify({ prompt, image_size: "square_hd", style: "vector_illustration", colors: [{ r: 241, g: 195, b: 99 }, { r: 20, g: 33, b: 61 }, { r: 244, g: 240, b: 230 }] }) })).json();
  if (!post.status_url) throw new Error(JSON.stringify(post).slice(0, 300));
  for (let k = 0; k < 120; k++) { await new Promise((s) => setTimeout(s, 2500)); const st = await (await fetch(post.status_url, { headers: auth })).json(); if (st.status === "COMPLETED") break; }
  const o = await (await fetch(post.response_url, { headers: auth })).json();
  const u = o.images?.[0]?.url; if (!u) throw new Error(JSON.stringify(o).slice(0, 300));
  const buf = Buffer.from(await (await fetch(u)).arrayBuffer());
  writeFileSync(`${T}step1_${i}.${u.includes(".svg") ? "svg" : "png"}`, buf);
  console.log(i, u.slice(-8));
};
await Promise.all([0, 1, 2, 3].map(one));
