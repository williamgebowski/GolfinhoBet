// Script alternativo usando SVG -> PNG via sharp
// Executar com: node scripts/generate-icons-simple.js
// Requer: pnpm add -D sharp

import sharp from "sharp";
import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const svgIcon = `
<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0ea5e9;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#14b8a6;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#grad)" rx="80"/>
  <text x="256" y="320" font-size="280" text-anchor="middle" fill="#ffffff">🐬</text>
</svg>
`;

async function generateIcons() {
  const publicDir = join(__dirname, "..", "public");

  // 192x192
  await sharp(Buffer.from(svgIcon))
    .resize(192, 192)
    .png()
    .toFile(join(publicDir, "icon-192.png"));
  console.log("✓ Gerado: icon-192.png");

  // 512x512
  await sharp(Buffer.from(svgIcon))
    .resize(512, 512)
    .png()
    .toFile(join(publicDir, "icon-512.png"));
  console.log("✓ Gerado: icon-512.png");

  // Favicon 32x32
  await sharp(Buffer.from(svgIcon))
    .resize(32, 32)
    .png()
    .toFile(join(publicDir, "favicon.ico"));
  console.log("✓ Gerado: favicon.ico");

  console.log("\n✅ Todos os ícones foram gerados!");
}

generateIcons().catch(console.error);
