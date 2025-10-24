// Provably Fair helpers com SHA-256

export async function sha256Hex(input: string): Promise<string> {
  if (typeof window === "undefined" || !window.crypto || !window.crypto.subtle) {
    // Fallback simples para SSR (não será usado em produção SSG)
    return "0000000000000000000000000000000000000000000000000000000000000000";
  }

  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  return hashHex;
}

export function hashToFloat(hashHex: string): number {
  // Pegar primeiros 8 bytes (16 caracteres hex) e converter para float [0,1)
  const hex8 = hashHex.substring(0, 16);
  const num = parseInt(hex8, 16);
  const max = Math.pow(2, 64);
  return num / max;
}

export async function generateResult(
  serverSeed: string,
  clientSeed: string,
  nonce: number
): Promise<{ hash: string; result: number }> {
  const combined = `${serverSeed}:${clientSeed}:${nonce}`;
  const hash = await sha256Hex(combined);
  const result = hashToFloat(hash);
  return { hash, result };
}
