import { useState, useEffect } from "react";
import * as wallet from "@/lib/wallet";

export function useWallet() {
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    setBalance(wallet.getBalance());
  }, []);

  const addFunds = (amount: number) => {
    const newBalance = wallet.add(amount);
    setBalance(newBalance);
  };

  const deductFunds = (amount: number): boolean => {
    const success = wallet.sub(amount);
    if (success) {
      setBalance(wallet.getBalance());
    }
    return success;
  };

  const resetBalance = () => {
    wallet.reset();
    setBalance(wallet.getBalance());
  };

  return {
    balance,
    addFunds,
    deductFunds,
    resetBalance,
  };
}
