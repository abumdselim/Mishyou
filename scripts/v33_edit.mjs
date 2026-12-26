/** v3.3 — AI edit of the hero photo region via z-ai-web-dev-sdk. */
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const PROMPT = `High-end portrait photo edit. Completely remove from the background: the glowing orange ring, the dotted grid pattern, and every diagonal geometric line. Rebuild the entire background as an ultra-smooth deep charcoal vertical gradient from #101010 to #050505, with one very subtle warm amber ambient glow diffusing softly behind the person's head and shoulders, perfectly smooth transitions with no visible edges, gentle warm rim light along the hair and shoulders for natural separation, and a soft realistic ambient shadow beneath the shoulders. Preserve the person with maximum accuracy: keep the exact same face, black sunglasses, beard, hairstyle, skin tone, dark burgundy shirt, body proportions, pose and framing unchanged. Strictly no rings, no halos, no circles, no dotted patterns, no geometric lines, no neon, no text, no UI elements, no futuristic shapes, no busy textures. Premium editorial corporate photography, Apple-inspired minimalism, sophisticated and understated.`;

const b64 = fs.readFileSync('/tmp/herofix/R1.png').toString('base64');
const zai = await ZAI.create();
const res = await zai.images.generations.edit({
  prompt: PROMPT,
  images: [{ url: `data:image/png;base64,${b64}` }],
  size: '864x1152',
});
const out = res.data[0].base64;
fs.writeFileSync('/tmp/herofix/R1_edit.png', Buffer.from(out, 'base64'));
console.log('edited saved:', Buffer.from(out, 'base64').length, 'bytes');
