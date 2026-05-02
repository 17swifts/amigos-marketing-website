/**
 * One-off script to generate placeholder SVG headshots and a founding-story
 * image for the site. Run once after a fresh clone if those files are missing.
 *
 *   node scripts/generate-placeholders.mjs
 *
 * Real images can be dropped in to replace these (any format) — just update
 * the corresponding `photo` path in src/content/site.ts.
 */

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const palette = [
  { bg: "#C7BEFF", fg: "#2E2A6E" },
  { bg: "#F4A6A0", fg: "#2E2A6E" },
  { bg: "#BFD3F2", fg: "#2E2A6E" },
  { bg: "#8B7FE0", fg: "#FFFFFF" },
  { bg: "#FAF4EC", fg: "#2E2A6E" },
];

function initials(name) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function avatarSvg(name, idx) {
  const c = palette[idx % palette.length];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <rect width="200" height="200" fill="${c.bg}"/>
  <circle cx="100" cy="84" r="38" fill="${c.fg}" fill-opacity="0.85"/>
  <path d="M30 200 C 30 140, 170 140, 170 200 Z" fill="${c.fg}" fill-opacity="0.85"/>
  <text x="100" y="100" text-anchor="middle" dominant-baseline="middle"
        font-family="Mulish, sans-serif" font-size="46" font-weight="900"
        fill="${c.bg}">${initials(name)}</text>
</svg>
`;
}

const team = [
  "afra",
  "adile",
  "sofia",
  "daniela",
  "nancy",
  "afia",
  "ellen",
];

const foundingStorySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F4A6A0"/>
      <stop offset="50%" stop-color="#C7BEFF"/>
      <stop offset="100%" stop-color="#8B7FE0"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" rx="48" fill="url(#g)"/>
  <g fill="#FFFFFF" fill-opacity="0.85">
    <circle cx="180" cy="280" r="56"/>
    <circle cx="320" cy="240" r="62"/>
    <circle cx="460" cy="260" r="58"/>
    <circle cx="600" cy="290" r="54"/>
    <path d="M120 600 C 120 460, 260 460, 260 600 Z"/>
    <path d="M260 600 C 260 440, 400 440, 400 600 Z"/>
    <path d="M400 600 C 400 460, 540 460, 540 600 Z"/>
    <path d="M540 600 C 540 470, 680 470, 680 600 Z"/>
  </g>
  <text x="400" y="540" text-anchor="middle"
        font-family="Mulish, sans-serif" font-size="28" font-weight="800"
        fill="#2E2A6E" fill-opacity="0.7">Founding Story photo placeholder</text>
</svg>
`;

async function main() {
  await mkdir(join(ROOT, "public/images/team"), { recursive: true });

  for (let i = 0; i < team.length; i++) {
    const name = team[i];
    const file = join(ROOT, "public/images/team", `${name}.svg`);
    await writeFile(file, avatarSvg(name, i));
    console.log("wrote", file);
  }

  const founding = join(ROOT, "public/images/founding-story.svg");
  await writeFile(founding, foundingStorySvg);
  console.log("wrote", founding);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
