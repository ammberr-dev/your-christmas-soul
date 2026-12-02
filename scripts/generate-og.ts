import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";
import { SOULS } from "../src/content/souls";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = resolve(ROOT, "public/og");
mkdirSync(OUT, { recursive: true });

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const WIDTH = 1200;
const HEIGHT = 630;

type Card = {
  file: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  accent: string;
  emoji?: string;
};

const frame = (card: Card) => {
  const titleSize = card.title.length > 15 ? 76 : card.title.length > 11 ? 86 : 96;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#111b31"/>
      <stop offset="55%" stop-color="#0a1120"/>
      <stop offset="100%" stop-color="#070a14"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="42%" r="50%">
      <stop offset="0%" stop-color="${card.accent}" stop-opacity="0.30"/>
      <stop offset="55%" stop-color="${card.accent}" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="${card.accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f6d79b" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#f6d79b" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)"/>
  <ellipse cx="600" cy="270" rx="520" ry="330" fill="url(#glow)"/>
  <rect x="44" y="44" width="1112" height="542" rx="28" fill="none" stroke="#f7efe1" stroke-opacity="0.13"/>

  <g opacity="0.5">
    <circle cx="86" cy="86" r="18" fill="url(#starGlow)"/>
    <path d="M600 118l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#f0b768" opacity="0.9"/>
  </g>

  <text x="86" y="92" font-family="Helvetica, Arial, sans-serif" font-size="17" letter-spacing="7" fill="#f7efe1" fill-opacity="0.55">THE CHRISTMAS WITHIN</text>
  <text x="1114" y="92" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="17" letter-spacing="6" fill="#f0b768" fill-opacity="0.8">2026</text>

  ${card.emoji ? `<text x="600" y="212" text-anchor="middle" font-family="Apple Color Emoji, Segoe UI Emoji, sans-serif" font-size="58">${card.emoji}</text>` : ""}

  <text x="600" y="262" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="17" letter-spacing="9" fill="#f0b768" fill-opacity="0.9">${escape(card.eyebrow)}</text>

  <text x="600" y="365" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${titleSize}" fill="#f7efe1">${escape(card.title)}</text>

  <text x="600" y="425" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="34" fill="${card.accent}">${escape(card.subtitle)}</text>

  <line x1="470" y1="482" x2="730" y2="482" stroke="#f7efe1" stroke-opacity="0.18"/>
  <text x="600" y="525" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="15" letter-spacing="5" fill="#f7efe1" fill-opacity="0.5">13 QUESTIONS · 3 SPIRITS · 1 SOUL</text>

  <text x="86" y="566" font-family="Helvetica, Arial, sans-serif" font-size="14" letter-spacing="3" fill="#f7efe1" fill-opacity="0.38">A CHRISTMAS STORY FOR 2026</text>
  <text x="1114" y="566" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="14" letter-spacing="3" fill="#f7efe1" fill-opacity="0.38">THE CHRISTMAS WITHIN</text>
</svg>`;
};

const cards: Card[] = [
  {
    file: "default.png",
    eyebrow: "AN INTERACTIVE CHRISTMAS STORY",
    title: "The Christmas Within",
    subtitle: "Thirteen questions. Three spirits. One soul.",
    accent: "#f0b768",
  },
  ...SOULS.map((soul) => ({
    file: `${soul.id}.png`,
    eyebrow: "YOUR CHRISTMAS SOUL",
    title: soul.name.en,
    subtitle: soul.tagline.en,
    accent: soul.palette.glow,
    emoji: soul.emoji,
  })),
];

async function main() {
  for (const card of cards) {
    const svg = frame(card);
    await sharp(Buffer.from(svg))
      .png({ compressionLevel: 9 })
      .toFile(resolve(OUT, card.file));
    console.log(`wrote public/og/${card.file}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
