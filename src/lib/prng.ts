// PRNG determinístico com seed ou crypto.getRandomValues

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

function mulberry32(seed: number): () => number {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function prng(seed?: string): () => number {
  if (!seed) {
    // Usar crypto.getRandomValues se disponível
    if (typeof window !== "undefined" && window.crypto && window.crypto.getRandomValues) {
      return () => {
        const arr = new Uint32Array(1);
        window.crypto.getRandomValues(arr);
        return arr[0] / 4294967296;
      };
    }
    // Fallback para Math.random
    return Math.random;
  }

  // PRNG determinístico com seed
  const numericSeed = hashString(seed);
  return mulberry32(numericSeed);
}
