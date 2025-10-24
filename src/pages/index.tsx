import Link from "next/link";
import Container from "@/components/Container";
import Card from "@/components/Card";
import Button from "@/components/Button";

export default function Home() {
  return (
    <div className="py-12">
      <Container>
        {/* Hero */}
        <section className="text-center mb-16">
          <div className="inline-block text-6xl mb-4" role="img" aria-label="Golfinho">
            🐬
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Golfinho Bet — Demo Mode
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Jogos client-side, sem dinheiro real. Experimente Crash e Slots 3x3.
          </p>
          <Link href="/demo">
            <Button size="lg" className="text-lg px-8 py-4">
              Entrar no Modo Demo
            </Button>
          </Link>
        </section>

        {/* Cards de Jogos */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Jogos Disponíveis</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <div className="text-center">
                <div className="text-4xl mb-3">🚀</div>
                <h3 className="text-xl font-bold mb-2">Crash</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Aposta com multiplicador crescente. Faça cashout antes do crash!
                </p>
                <Link href="/demo">
                  <Button variant="primary" className="w-full">
                    Jogar
                  </Button>
                </Link>
              </div>
            </Card>

            <Card>
              <div className="text-center">
                <div className="text-4xl mb-3">🎰</div>
                <h3 className="text-xl font-bold mb-2">Slots 3x3</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Símbolos com prêmios. Combine 3 iguais para ganhar!
                </p>
                <Link href="/demo">
                  <Button variant="primary" className="w-full">
                    Jogar
                  </Button>
                </Link>
              </div>
            </Card>

            <Card>
              <div className="text-center">
                <div className="text-4xl mb-3">🔒</div>
                <h3 className="text-xl font-bold mb-2">Provably Fair</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Sistema de verificação com SHA-256 para transparência.
                </p>
                <Link href="/provably-fair">
                  <Button variant="secondary" className="w-full">
                    Ver Mais
                  </Button>
                </Link>
              </div>
            </Card>

            <Card>
              <div className="text-center">
                <div className="text-4xl mb-3">🛡️</div>
                <h3 className="text-xl font-bold mb-2">Jogo Responsável</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Informações sobre segurança e limites. 18+
                </p>
                <Link href="/responsible-gambling">
                  <Button variant="secondary" className="w-full">
                    Saiba Mais
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </section>

        {/* Como Funciona */}
        <section>
          <Card className="bg-gradient-to-br from-primary-50 to-teal-50 border-primary-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Como Funciona (Demo)</h2>
            <div className="space-y-3 text-gray-700">
              <p className="flex items-start">
                <span className="mr-2">✅</span>
                <span>
                  <strong>100% Client-Side:</strong> Todos os jogos rodam no seu navegador, sem
                  servidor backend.
                </span>
              </p>
              <p className="flex items-start">
                <span className="mr-2">💰</span>
                <span>
                  <strong>Sem Dinheiro Real:</strong> Saldo demo de R$ 1.000,00 para testar os
                  jogos livremente.
                </span>
              </p>
              <p className="flex items-start">
                <span className="mr-2">🔐</span>
                <span>
                  <strong>Provably Fair:</strong> Sistema educacional de verificação com hash
                  SHA-256.
                </span>
              </p>
              <p className="flex items-start">
                <span className="mr-2">📱</span>
                <span>
                  <strong>PWA:</strong> Instale como aplicativo no seu dispositivo para acesso
                  rápido.
                </span>
              </p>
            </div>
          </Card>
        </section>
      </Container>
    </div>
  );
}
