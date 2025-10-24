// Lógica do jogo Crash (client-side)

import { prng } from "@/lib/prng";

export interface CrashResult {
  crashPoint: number;
  won: boolean;
  profit: number;
}

export function generateCrashPoint(seed?: string): number {
  const rng = prng(seed);
  const random = rng();
  
  // Curva: maioria dos crashes entre 1.0x e 3.0x
  // Fórmula: 1 / (1 - random) com limite
  const crash = Math.max(1.0, Math.min(10.0, 1 / (1 - random * 0.99)));
  return parseFloat(crash.toFixed(2));
}

export function playCrash(
  betAmount: number,
  cashoutMultiplier: number,
  crashPoint: number
): CrashResult {
  if (cashoutMultiplier >= crashPoint) {
    // Perdeu
    return {
      crashPoint,
      won: false,
      profit: -betAmount,
    };
  }

  // Ganhou
  const winAmount = betAmount * cashoutMultiplier;
  return {
    crashPoint,
    won: true,
    profit: winAmount - betAmount,
  };
}

export function simulateCrashRound(
  betAmount: number,
  autoCashout?: number,
  seed?: string
): CrashResult {
  const crashPoint = generateCrashPoint(seed);
  const cashout = autoCashout || crashPoint - 0.01; // Se não tem auto, assume cashout manual antes do crash
  
  return playCrash(betAmount, cashout, crashPoint);
}
