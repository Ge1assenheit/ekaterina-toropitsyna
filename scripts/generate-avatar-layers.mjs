import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const original = resolve(root, 'public/assets/avatar-neiroochki.png');
const blank = resolve(root, 'artwork/avatar-rig/blank-source.png');
const closed = resolve(root, 'artwork/avatar-rig/closed-source.png');
const output = resolve(root, 'public/assets/avatar-rig');
const size = 1254;

// Coordinates are measured on the original 1254 × 1254 canvas. These masks
// isolate imagegen's edits to the eyes; the rest of the face stays original.
const masks = {
  underpaint: [
    [585, 515, 42, 34], [834, 440, 42, 37]
  ],
  leftIris: [[585, 515, 33, 27]],
  rightIris: [[834, 440, 33, 29]],
  blink: [
    [505, 513, 128, 70], [782, 441, 126, 77]
  ]
};

function mask(ellipses, blur) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <defs><filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${blur}"/></filter></defs>
    ${ellipses.map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="white" filter="url(#soft)"/>`).join('')}
  </svg>`);
}

async function layer(source, name, areas, blur) {
  await sharp(source).ensureAlpha().composite([{ input: mask(areas, blur), blend: 'dest-in' }])
    .png().toFile(resolve(output, name));
}

for (const path of [original, blank, closed]) {
  const { width, height, hasAlpha } = await sharp(path).metadata();
  if (width !== size || height !== size || !hasAlpha) throw new Error(`${path} must be a transparent ${size} × ${size} PNG`);
}
await mkdir(output, { recursive: true });
await Promise.all([
  layer(blank, 'underpaint.png', masks.underpaint, 3),
  layer(original, 'iris-left.png', masks.leftIris, 1.5),
  layer(original, 'iris-right.png', masks.rightIris, 1.5),
  layer(closed, 'blink.png', masks.blink, 7)
]);
console.log(`Avatar eye layers written to ${output}`);
