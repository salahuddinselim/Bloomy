import { mkdir } from "node:fs/promises";
import sharp from "sharp";

/*
 * Generates the BloomStory icon set from one geometric mark: an eight-petal
 * ivory bloom on oxblood with a dusty-rose heart and a gold center. Run with
 * `npm run icons`.
 */
const SIZE = 512;
const petal = (angle) =>
  `<ellipse cx="256" cy="168" rx="54" ry="92" fill="#faf6ef" opacity="0.92" transform="rotate(${angle} 256 256)"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#6b1f2a"/>
  <circle cx="256" cy="256" r="196" fill="none" stroke="#faf6ef" stroke-opacity="0.25" stroke-width="2"/>
  ${[0, 45, 90, 135, 180, 225, 270, 315].map(petal).join("")}
  <circle cx="256" cy="256" r="46" fill="#c98a92"/>
  <circle cx="256" cy="256" r="24" fill="#b08d57"/>
</svg>`;

const targets = [
  ["app/apple-icon.png", 180],
  ["app/icon.png", 192],
  ["public/icons/icon-192.png", 192],
  ["public/icons/icon-512.png", 512],
];

await mkdir("public/icons", { recursive: true });
for (const [path, px] of targets) {
  await sharp(Buffer.from(svg)).resize(px, px).png().toFile(path);
  console.log(`${path} (${px}x${px})`);
}
