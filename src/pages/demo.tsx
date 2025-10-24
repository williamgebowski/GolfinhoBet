import { useState } from "react";
import Container from "@/components/Container";
import Button from "@/components/Button";
import Badge from "@/components/Badge";
import CrashGame from "@/components/CrashGame";
import SlotsGame from "@/components/SlotsGame";
import { useWallet } from "@/hooks/useWallet";
import { formatCurrency } from "@/utils/format";

export default function Demo() {
  const { balance, addFunds, deductFunds, resetBalance } = useWallet();
  const [activeGame, setActiveGame] = useState<"crash" | "slots">("crash");

  const handleBet = (amount: number): boolean => {
    return deductFunds(amount);
  };

  const handleWin = (amount: number) => {
    addFunds(amount);
  };

  return (
    <div className="py-12">
      <Container>
        {/* Header com Saldo */}
        <div className="mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Modo Demo</h1>
            <p className="text-gray-600">Jogue sem risco com saldo virtual</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm text-gray-600">Saldo Demo</div>
              <Badge variant="success" className="text-lg px-4 py-2">
                {formatCurrency(balance)}
              </Badge>
            </div>
            <div className="flex flex-col gap-2">
              <Button size="sm" onClick={() => addFunds(100)} variant="secondary">
                + R$ 100
              </Button>
              <Button size="sm" onClick={resetBalance} variant="danger">
                Resetar
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs de Jogos */}
        <div className="mb-6 flex gap-2">
          <Button
            variant={activeGame === "crash" ? "primary" : "secondary"}
            onClick={() => setActiveGame("crash")}
          >
            🚀 Crash
          </Button>
          <Button
            variant={activeGame === "slots" ? "primary" : "secondary"}
            onClick={() => setActiveGame("slots")}
          >
            🎰 Slots 3x3
          </Button>
        </div>

        {/* Jogos */}
        <div className="grid lg:grid-cols-1 gap-6">
          {activeGame === "crash" && <CrashGame onBet={handleBet} onWin={handleWin} />}
          {activeGame === "slots" && <SlotsGame onBet={handleBet} onWin={handleWin} />}
        </div>

        {/* Aviso */}
        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>⚠️ Lembre-se:</strong> Este é um ambiente demo. Nenhum dinheiro real está
            envolvido. O saldo é armazenado localmente no seu navegador.
          </p>
        </div>
      </Container>
    </div>
  );
}
