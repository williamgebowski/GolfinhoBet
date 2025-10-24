import { useState } from "react";
import Container from "@/components/Container";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { generateResult } from "@/lib/provably";

export default function ProvablyFair() {
  const [serverSeed, setServerSeed] = useState("server_secret_123");
  const [clientSeed, setClientSeed] = useState("client_seed_456");
  const [nonce, setNonce] = useState(1);
  const [result, setResult] = useState<{ hash: string; result: number } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCalculate = async () => {
    setLoading(true);
    try {
      const res = await generateResult(serverSeed, clientSeed, nonce);
      setResult(res);
    } catch (error) {
      console.error("Erro ao calcular:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12">
      <Container size="md">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🔒</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Provably Fair</h1>
          <p className="text-lg text-gray-600">
            Sistema de verificação com SHA-256 para transparência nos resultados.
          </p>
        </div>

        <Card className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Como Funciona</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>1. Server Seed:</strong> Gerado pelo servidor (hash revelado antes do jogo).
            </p>
            <p>
              <strong>2. Client Seed:</strong> Fornecido pelo jogador (pode ser alterado).
            </p>
            <p>
              <strong>3. Nonce:</strong> Contador incremental para cada rodada.
            </p>
            <p>
              <strong>4. Resultado:</strong> SHA-256(serverSeed:clientSeed:nonce) → número [0,1).
            </p>
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-bold mb-6">Calculadora de Verificação</h2>
          
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Server Seed
              </label>
              <input
                type="text"
                value={serverSeed}
                onChange={(e) => setServerSeed(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="server_secret_123"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client Seed
              </label>
              <input
                type="text"
                value={clientSeed}
                onChange={(e) => setClientSeed(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="client_seed_456"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nonce
              </label>
              <input
                type="number"
                value={nonce}
                onChange={(e) => setNonce(parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="1"
              />
            </div>
          </div>

          <Button onClick={handleCalculate} disabled={loading} className="w-full mb-6">
            {loading ? "Calculando..." : "Calcular Resultado"}
          </Button>

          {result && (
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Hash SHA-256</h3>
                <code className="block bg-white p-3 rounded border border-gray-200 text-xs break-all">
                  {result.hash}
                </code>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Resultado (0-1)</h3>
                <div className="bg-white p-3 rounded border border-gray-200">
                  <span className="text-2xl font-bold text-primary-600">
                    {result.result.toFixed(8)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </Card>

        <Card className="mt-8 bg-yellow-50 border-yellow-200">
          <p className="text-sm text-gray-700">
            <strong>⚠️ Nota:</strong> Este é um sistema educacional. Em produção, o hash do server
            seed seria revelado antes do jogo e o seed completo apenas após.
          </p>
        </Card>
      </Container>
    </div>
  );
}
