// Script para gerar ícones PNG simples com Canvas (Node.js)
// Executar com: node scripts/generate-icons.js

import { createCanvas } from "canvas";
import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { mkdirSync } from "fs";

const __dirname = dirname(fileURLToPath(import.meta.url));

function generateIcon(size, outputPath) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, "#0ea5e9");
  gradient.addColorStop(1, "#14b8a6");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // Desenhar emoji golfinho (texto)
  ctx.fillStyle = "#ffffff";
  ctx.font = `${size * 0.6}px Arial`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("🐬", size / 2, size / 2);

  // Salvar
  const buffer = canvas.toBuffer("image/png");
  writeFileSync(outputPath, buffer);
  console.log(`✓ Gerado: ${outputPath}`);
}

function generateFavicon() {
  const size = 32;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");

  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, "#0ea5e9");
  gradient.addColorStop(1, "#14b8a6");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = "#ffffff";
  ctx.font = `${size * 0.7}px Arial`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("🐬", size / 2, size / 2);

  const outputPath = join(__dirname, "..", "public", "favicon.ico");
  const buffer = canvas.toBuffer("image/png");
  writeFileSync(outputPath, buffer);
  console.log(`✓ Gerado: ${outputPath}`);
}

// Criar diretório public se não existir
const publicDir = join(__dirname, "..", "public");
try {
  mkdirSync(publicDir, { recursive: true });
} catch (e) {}

// Gerar ícones
generateIcon(192, join(publicDir, "icon-192.png"));
generateIcon(512, join(publicDir, "icon-512.png"));
generateFavicon();

console.log("\n✅ Todos os ícones foram gerados!");
