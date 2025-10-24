import { useState } from "react";
import Button from "./Button";
import Card from "./Card";
import { generateCrashPoint, playCrash } from "@/games/crash";
import { formatCurrency, formatMultiplier } from "@/utils/format";

interface CrashGameProps {
  onBet: (amount: number) => boolean;
  onWin: (amount: number) => void;
}

export default function CrashGame({ onBet, onWin }: CrashGameProps) {
  const [betAmount, setBetAmount] = useState(10);
  const [autoCashout, setAutoCashout] = useState<number | null>(2);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMultiplier, setCurrentMultiplier] = useState(1.0);
  const [crashPoint, setCrashPoint] = useState<number | null>(null);
  const [history, setHistory] = useState<number[]>([]);

  const startGame = () => {
    if (!onBet(betAmount)) {
      alert("Saldo insuficiente!");
      return;
    }

    const crash = generateCrashPoint();
    setCrashPoint(crash);
    setIsPlaying(true);
    setCurrentMultiplier(1.0);

    let mult = 1.0;
    const interval = setInterval(() => {
      mult += 0.1;
      setCurrentMultiplier(mult);

      if (autoCashout && mult >= autoCashout) {
        clearInterval(interval);
        handleCashout(mult, crash);
      }

      if (mult >= crash) {
        clearInterval(interval);
        if (!autoCashout || mult < autoCashout) {
          handleCrash(crash);
        }
      }
    }, 100);
  };

  const handleCashout = (mult: number, crash: number) => {
    const result = playCrash(betAmount, mult, crash);
    setIsPlaying(false);
    
    if (result.won) {
      onWin(betAmount + result.profit);
      alert(`Ganhou! ${formatCurrency(result.profit)} (${formatMultiplier(mult)})`);
    }
    
    setHistory((prev) => [crash, ...prev.slice(0, 9)]);
  };

  const handleCrash = (crash: number) => {
    setIsPlaying(false);
    alert(`Crashed em ${formatMultiplier(crash)}! Perdeu ${formatCurrency(betAmount)}`);
    setHistory((prev) => [crash, ...prev.slice(0, 9)]);
  };

  return (
    <Card>
      <h2 className="text-2xl font-bold mb-4">🚀 Crash</h2>
      
      <div className="mb-6 p-8 bg-gradient-to-br from-primary-500 to-teal-500 rounded-xl text-white text-center">
        <div className="text-6xl font-bold">
          {isPlaying ? formatMultiplier(currentMultiplier) : "1.00x"}
        </div>
        {crashPoint && !isPlaying && (
          <div className="mt-2 text-sm opacity-90">
            Crashed em {formatMultiplier(crashPoint)}
          </div>
        )}
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Valor da Aposta
          </label>
          <div className="flex gap-2">
            <Button size="sm" onClick={() => setBetAmount(1)} disabled={isPlaying}>
              R$ 1
            </Button>
            <Button size="sm" onClick={() => setBetAmount(5)} disabled={isPlaying}>
              R$ 5
            </Button>
            <Button size="sm" onClick={() => setBetAmount(10)} disabled={isPlaying}>
              R$ 10
            </Button>
            <Button size="sm" onClick={() => setBetAmount(20)} disabled={isPlaying}>
              R$ 20
            </Button>
            <input
              type="number"
              value={betAmount}
              onChange={(e) => setBetAmount(parseFloat(e.target.value) || 0)}
              disabled={isPlaying}
              className="flex-1 px-3 py-1 border border-gray-300 rounded-lg text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Auto Cashout (opcional)
          </label>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={autoCashout === 1.5 ? "primary" : "secondary"}
              onClick={() => setAutoCashout(1.5)}
              disabled={isPlaying}
            >
              1.5x
            </Button>
            <Button
              size="sm"
              variant={autoCashout === 2 ? "primary" : "secondary"}
              onClick={() => setAutoCashout(2)}
              disabled={isPlaying}
            >
              2x
            </Button>
            <Button
              size="sm"
              variant={autoCashout === 3 ? "primary" : "secondary"}
              onClick={() => setAutoCashout(3)}
              disabled={isPlaying}
            >
              3x
            </Button>
            <Button
              size="sm"
              variant={autoCashout === null ? "primary" : "secondary"}
              onClick={() => setAutoCashout(null)}
              disabled={isPlaying}
            >
              Manual
            </Button>
          </div>
        </div>
      </div>

      <Button onClick={startGame} disabled={isPlaying} className="w-full mb-4">
        {isPlaying ? "Jogando..." : "Apostar"}
      </Button>

      {history.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Histórico</h3>
          <div className="flex flex-wrap gap-2">
            {history.map((crash, i) => (
              <span
                key={i}
                className={`px-2 py-1 rounded text-xs font-medium ${
                  crash >= 2 ? "bg-teal-100 text-teal-700" : "bg-red-100 text-red-700"
                }`}
              >
                {formatMultiplier(crash)}
              </span>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
