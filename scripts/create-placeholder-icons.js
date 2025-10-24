// Script para criar ícones placeholder PNG simples
// Execute: node scripts/create-placeholder-icons.js
// Nota: Este é um placeholder. Use 'pnpm generate-icons' após instalar sharp

import { writeFileSync, readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

console.log("⚠️  Criando placeholders SVG para ícones...");
console.log("   Para ícones PNG reais, execute: pnpm generate-icons");

const svgContent = `<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0ea5e9;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#14b8a6;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#grad)" rx="80"/>
  <text x="256" y="340" font-size="280" text-anchor="middle" fill="#ffffff" font-family="Arial">🐬</text>
</svg>`;

const publicDir = join(__dirname, "..", "public");

// Criar arquivos SVG como placeholder
writeFileSync(join(publicDir, "icon-192.svg"), svgContent);
writeFileSync(join(publicDir, "icon-512.svg"), svgContent);
writeFileSync(join(publicDir, "favicon.svg"), svgContent);

console.log("✓ Placeholders SVG criados em /public");
console.log("\nPróximos passos:");
console.log("1. pnpm install");
console.log("2. pnpm generate-icons (gera PNG com sharp)");
