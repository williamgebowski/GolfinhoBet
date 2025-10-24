import { useState } from "react";
import Button from "./Button";
import Card from "./Card";
import { playSlots, PAYOUT_TABLE, type Symbol } from "@/games/slots3x3";
import { formatCurrency } from "@/utils/format";

interface SlotsGameProps {
  onBet: (amount: number) => boolean;
  onWin: (amount: number) => void;
}

export default function SlotsGame({ onBet, onWin }: SlotsGameProps) {
  const [betAmount, setBetAmount] = useState(5);
  const [grid, setGrid] = useState<Symbol[][]>([
    ["🐬", "⭐", "🍀"],
    ["💎", "🔔", "🐬"],
    ["⭐", "🍀", "💎"],
  ]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastResult, setLastResult] = useState<{ payout: number; winLines: number[] } | null>(
    null
  );

  const spin = () => {
    if (!onBet(betAmount)) {
      alert("Saldo insuficiente!");
      return;
    }

    setIsSpinning(true);
    setLastResult(null);

    setTimeout(() => {
      const result = playSlots(betAmount);
      setGrid(result.grid);
      setLastResult({ payout: result.payout, winLines: result.winLines });
      setIsSpinning(false);

      if (result.payout > 0) {
        onWin(result.payout);
        alert(`Ganhou ${formatCurrency(result.payout)}!`);
      }
    }, 1000);
  };

  return (
    <Card>
      <h2 className="text-2xl font-bold mb-4">🎰 Slots 3x3</h2>

      <div className="mb-6 p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
        <div className="grid grid-cols-3 gap-2">
          {grid.map((row, i) =>
            row.map((symbol, j) => (
              <div
                key={`${i}-${j}`}
                className={`bg-white rounded-lg p-4 text-4xl text-center ${
                  isSpinning ? "animate-pulse" : ""
                }`}
              >
                {symbol}
              </div>
            ))
          )}
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Valor da Aposta</label>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => setBetAmount(1)} disabled={isSpinning}>
            R$ 1
          </Button>
          <Button size="sm" onClick={() => setBetAmount(5)} disabled={isSpinning}>
            R$ 5
          </Button>
          <Button size="sm" onClick={() => setBetAmount(10)} disabled={isSpinning}>
            R$ 10
          </Button>
          <input
            type="number"
            value={betAmount}
            onChange={(e) => setBetAmount(parseFloat(e.target.value) || 0)}
            disabled={isSpinning}
            className="flex-1 px-3 py-1 border border-gray-300 rounded-lg text-sm"
          />
        </div>
      </div>

      <Button onClick={spin} disabled={isSpinning} className="w-full mb-4">
        {isSpinning ? "Girando..." : "Girar"}
      </Button>

      {lastResult && lastResult.payout > 0 && (
        <div className="mb-4 p-3 bg-teal-50 border border-teal-200 rounded-lg">
          <p className="text-sm font-medium text-teal-700">
            Ganhou {formatCurrency(lastResult.payout)}! ({lastResult.winLines.length} linha
            {lastResult.winLines.length > 1 ? "s" : ""})
          </p>
        </div>
      )}

      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Tabela de Prêmios</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {Object.entries(PAYOUT_TABLE).map(([symbol, multiplier]) => (
            <div key={symbol} className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <span className="text-xl">{symbol}</span>
              <span className="font-medium text-gray-700">{multiplier}x</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">
          * 3 símbolos iguais na horizontal ou diagonal
        </p>
      </div>
    </Card>
  );
}
