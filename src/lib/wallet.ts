// Wallet demo com localStorage

const KEY = "gb_demo_balance";
const INITIAL_BALANCE = 1000;

export function getBalance(): number {
  if (typeof window === "undefined") return INITIAL_BALANCE;
  
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === null) {
      setBalance(INITIAL_BALANCE);
      return INITIAL_BALANCE;
    }
    const parsed = parseFloat(stored);
    return isNaN(parsed) ? INITIAL_BALANCE : Math.max(0, parsed);
  } catch {
    return INITIAL_BALANCE;
  }
}

export function setBalance(value: number): void {
  if (typeof window === "undefined") return;
  
  try {
    const safe = Math.max(0, value);
    localStorage.setItem(KEY, safe.toFixed(2));
  } catch {
    // Ignorar erros de localStorage
  }
}

export function add(amount: number): number {
  const current = getBalance();
  const newBalance = current + amount;
  setBalance(newBalance);
  return newBalance;
}

export function sub(amount: number): boolean {
  const current = getBalance();
  if (current < amount) return false;
  
  const newBalance = current - amount;
  setBalance(newBalance);
  return true;
}

export function reset(): void {
  setBalance(INITIAL_BALANCE);
}
