// Lógica do jogo Slots 3x3 (client-side)

import { prng } from "@/lib/prng";

export const SYMBOLS = ["🐬", "⭐", "🍀", "💎", "🔔"] as const;
export type Symbol = (typeof SYMBOLS)[number];

export interface SlotsResult {
  grid: Symbol[][];
  winLines: number[];
  payout: number;
}

export interface PayoutTable {
  [key: string]: number;
}

export const PAYOUT_TABLE: PayoutTable = {
  "🐬": 10,
  "⭐": 5,
  "🍀": 3,
  "💎": 8,
  "🔔": 4,
};

function getRandomSymbol(rng: () => number): Symbol {
  const index = Math.floor(rng() * SYMBOLS.length);
  return SYMBOLS[index];
}

export function spinSlots(seed?: string): Symbol[][] {
  const rng = prng(seed);
  const grid: Symbol[][] = [];

  for (let row = 0; row < 3; row++) {
    grid[row] = [];
    for (let col = 0; col < 3; col++) {
      grid[row][col] = getRandomSymbol(rng);
    }
  }

  return grid;
}

export function checkWinLines(grid: Symbol[][]): number[] {
  const winLines: number[] = [];

  // Linhas horizontais (0, 1, 2)
  for (let row = 0; row < 3; row++) {
    if (grid[row][0] === grid[row][1] && grid[row][1] === grid[row][2]) {
      winLines.push(row);
    }
  }

  // Diagonal principal (linha 3)
  if (grid[0][0] === grid[1][1] && grid[1][1] === grid[2][2]) {
    winLines.push(3);
  }

  // Diagonal secundária (linha 4)
  if (grid[0][2] === grid[1][1] && grid[1][1] === grid[2][0]) {
    winLines.push(4);
  }

  return winLines;
}

export function calculatePayout(grid: Symbol[][], winLines: number[], betAmount: number): number {
  if (winLines.length === 0) return 0;

  let totalMultiplier = 0;

  for (const line of winLines) {
    let symbol: Symbol;

    if (line < 3) {
      // Linha horizontal
      symbol = grid[line][0];
    } else if (line === 3) {
      // Diagonal principal
      symbol = grid[1][1];
    } else {
      // Diagonal secundária
      symbol = grid[1][1];
    }

    totalMultiplier += PAYOUT_TABLE[symbol] || 0;
  }

  return betAmount * totalMultiplier;
}

export function playSlots(betAmount: number, seed?: string): SlotsResult {
  const grid = spinSlots(seed);
  const winLines = checkWinLines(grid);
  const payout = calculatePayout(grid, winLines, betAmount);

  return {
    grid,
    winLines,
    payout,
  };
}
