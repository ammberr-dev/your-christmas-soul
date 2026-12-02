import { resolve } from "node:path";
import sharp from "sharp";

const ROOT = resolve(import.meta.dirname, "..");

const mark = (size: number) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="ink" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#121a2e"/>
      <stop offset="1" stop-color="#070a14"/>
    </linearGradient>
    <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f6d79b"/>
      <stop offset="1" stop-color="#d68f45"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="url(#ink)"/>
  <circle cx="32" cy="31" r="17" fill="#f0b768" opacity="0.14"/>
  <path d="M32 9c2.3 9.6 8.1 15.4 17.7 17.7C40.1 29 34.3 34.8 32 44.4 29.7 34.8 23.9 29 14.3 26.7 23.9 24.4 29.7 18.6 32 9Z" fill="none" stroke="url(#brass)" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="32" cy="26.7" r="3.1" fill="#f6d79b"/>
  <path d="M20 50h24" stroke="url(#brass)" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
</svg>`;

async function main() {
  const targets: Array<[string, number]> = [
    ["public/icon-192.png", 192],
    ["public/icon-512.png", 512],
    ["public/apple-touch-icon.png", 180],
    ["src/app/apple-icon.png", 180],
  ];

  for (const [file, size] of targets) {
    await sharp(Buffer.from(mark(size)))
      .png({ compressionLevel: 9 })
      .resize(size, size)
      .toFile(resolve(ROOT, file));
    console.log(`wrote ${file}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
