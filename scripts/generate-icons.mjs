/*
 * generate-icons.mjs: renders RoGin's home-screen icons from public/app-icon.svg.
 *
 * Adapted from Whist's script of the same name, which uses resvg. RoGin uses
 * sharp instead, because Next.js already installs it, so no new dependency.
 * The SVG stays the single source: change the art there, run this, commit the PNGs.
 *
 * Outputs (into /public):
 *   pwa-192x192.png            standard icon ("any")
 *   pwa-512x512.png            standard icon ("any")
 *   pwa-maskable-512x512.png   maskable icon; the art is inside the safe zone
 *   apple-touch-icon.png       180x180 for the iPhone home screen (opaque)
 *
 * Run: npm run icons
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const svg = readFileSync(join(PUBLIC, 'app-icon.svg'));

const outputs = [
  ['pwa-192x192.png', 192],
  ['pwa-512x512.png', 512],
  ['pwa-maskable-512x512.png', 512],
  ['apple-touch-icon.png', 180],
];

for (const [name, size] of outputs) {
  const info = await sharp(svg, { density: 72 * (size / 512) * 4 })
    .resize(size, size)
    .png()
    .toFile(join(PUBLIC, name));
  if (info.width !== size || info.height !== size) {
    throw new Error(`${name} rendered at ${info.width}x${info.height}, expected ${size}x${size}`);
  }
  console.log(`wrote public/${name} (${size}x${size}, ${info.size} bytes)`);
}
