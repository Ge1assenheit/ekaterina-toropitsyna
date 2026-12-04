import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const original = resolve(root, 'public/assets/avatar-neiroochki.png');
const repairedSource = resolve(root, 'artwork/avatar-rig/sweater-source.png');
const output = resolve(root, 'public/assets/avatar-neiroochki-repaired.png');
const size = 1254;

// Encloses the broad white wedge between the shoulder, forearm and cuff.
// Only bright pixels within it are replaced; the face and other art are exact
// pixels from the supplied original.
const area = [
  [472, 940], [540, 965], [470, 1030], [415, 1100], [390, 1180],
  [322, 1253], [140, 1253], [180, 1160], [235, 1060], [305, 1010]
];

function inside(x, y) {
  let hit = false;
  for (let i = 0, j = area.length - 1; i < area.length; j = i++) {
    const [xi, yi] = area[i], [xj, yj] = area[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

for (const file of [original, repairedSource]) {
  const { width, height, hasAlpha } = await sharp(file).metadata();
  if (width !== size || height !== size || !hasAlpha) throw new Error(`${file} must be a transparent ${size} × ${size} PNG`);
}
const { data, info } = await sharp(original).raw().toBuffer({ resolveWithObject: true });
const maskData = Buffer.alloc(size * size);
for (let y = 940; y < size; y++) {
  for (let x = 140; x < 541; x++) {
    if (!inside(x, y)) continue;
    const i = (y * size + x) * info.channels;
    const [r, g, b, a] = data.subarray(i, i + 4);
    if (a > 160 && r > 165 && g > 165 && b > 165 && Math.max(r, g, b) - Math.min(r, g, b) < 40) {
      maskData[y * size + x] = 255;
    }
  }
}
const softMask = await sharp(maskData, { raw: { width: size, height: size, channels: 1 } })
  .dilate(9).blur(4).raw().toBuffer();
const rgbaMask = Buffer.alloc(size * size * 4, 255);
for (let i = 0; i < softMask.length; i++) rgbaMask[i * 4 + 3] = softMask[i];
const mask = await sharp(rgbaMask, { raw: { width: size, height: size, channels: 4 } }).png().toBuffer();
const patch = await sharp(repairedSource).ensureAlpha()
  .composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
await sharp(original).composite([{ input: patch }]).png().toFile(output);
console.log(`Repaired portrait written to ${output}`);
