/** Candidates for the v1 Key Benefits background: a studio dog photo with room for text on the left.
 *  node --env-file=$HOME/.claude/credentials.env scripts/gen-kb-dog.mjs */
import { writeFileSync } from "fs";
const KEY = process.env.FAL_KEY; if (!KEY) throw new Error("FAL_KEY not set");
const auth = { Authorization: `Key ${KEY}`, "Content-Type": "application/json" };
const T = "/private/tmp/claude-501/s/453722758728/scratchpad/";
const body = {
  prompt: "Professional studio pet photograph, square composition. A happy golden retriever sitting calmly in the lower right of the frame, body angled slightly to the left, looking up and to the left with a soft, hopeful expression, cropped at the chest at the bottom edge of the frame. The dog's head is in the right half of the frame, about two thirds of the way down. Seamless pale sky blue to warm cream backdrop, soft diffused studio light, shallow depth of field, clean premium advertising look. The entire left half and the top of the frame are empty smooth backdrop with no objects. No text, no logos, no people, no hands, no props.",
  image_size: "square_hd", num_images: 4, num_inference_steps: 34,
};
const post = await (await fetch("https://queue.fal.run/fal-ai/flux/dev", { method: "POST", headers: auth, body: JSON.stringify(body) })).json();
if (!post.status_url) throw new Error(JSON.stringify(post).slice(0, 300));
for (let i = 0; i < 120; i++) { await new Promise((s) => setTimeout(s, 2500)); const st = await (await fetch(post.status_url, { headers: auth })).json(); if (st.status === "COMPLETED") break; if (i === 119) throw new Error("timed out"); }
const o = await (await fetch(post.response_url, { headers: auth })).json();
for (const [i, im] of (o.images || []).entries()) writeFileSync(`${T}kb_${i}.png`, Buffer.from(await (await fetch(im.url)).arrayBuffer()));
console.log("n", o.images?.length);
