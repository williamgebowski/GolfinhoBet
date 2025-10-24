import Container from "@/components/Container";
import Card from "@/components/Card";

export default function ResponsibleGambling() {
  return (
    <div className="py-12">
      <Container size="md">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🛡️</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Jogo Responsável</h1>
          <p className="text-lg text-gray-600">
            Informações importantes sobre segurança e limites.
          </p>
        </div>

        <Card className="mb-6">
          <h2 className="text-2xl font-bold mb-4">⚠️ Aviso Importante</h2>
          <div className="space-y-3 text-gray-700">
            <p className="text-lg font-semibold text-red-600">
              Esta é uma plataforma DEMO sem valor monetário real.
            </p>
            <p>
              Todos os jogos são executados localmente no navegador (client-side) e não envolvem
              transações financeiras reais.
            </p>
            <p>
              O saldo demo é apenas para fins educacionais e de demonstração da mecânica dos jogos.
            </p>
          </div>
        </Card>

        <Card className="mb-6">
          <h2 className="text-2xl font-bold mb-4">🔞 Idade Mínima</h2>
          <p className="text-gray-700">
            Mesmo sendo uma plataforma demo, recomendamos que apenas maiores de 18 anos utilizem
            este sistema, seguindo as diretrizes internacionais de jogos de azar.
          </p>
        </Card>

        <Card className="mb-6">
          <h2 className="text-2xl font-bold mb-4">📚 Propósito Educacional</h2>
          <div className="space-y-3 text-gray-700">
            <p>Esta plataforma foi criada para:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Demonstrar mecânicas de jogos client-side</li>
              <li>Ilustrar conceitos de Provably Fair com SHA-256</li>
              <li>Servir como exemplo de PWA (Progressive Web App)</li>
              <li>Mostrar boas práticas de desenvolvimento web</li>
            </ul>
          </div>
        </Card>

        <Card className="mb-6">
          <h2 className="text-2xl font-bold mb-4">🆘 Recursos de Ajuda</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              Se você ou alguém que conhece tem problemas com jogos de azar, procure ajuda
              profissional:
            </p>
            <ul className="space-y-2">
              <li>
                <strong>CVV (Centro de Valorização da Vida):</strong>{" "}
                <a href="tel:188" className="text-primary-600 hover:underline">
                  188
                </a>
              </li>
              <li>
                <strong>CAPS (Centro de Atenção Psicossocial):</strong> Procure a unidade mais
                próxima
              </li>
              <li>
                <strong>Jogadores Anônimos:</strong>{" "}
                <a
                  href="https://www.jogadoresanonimos.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:underline"
                >
                  jogadoresanonimos.com.br
                </a>
              </li>
            </ul>
          </div>
        </Card>

        <Card className="bg-primary-50 border-primary-200">
          <h2 className="text-2xl font-bold mb-4">💡 Lembre-se</h2>
          <ul className="space-y-2 text-gray-700">
            <li>✅ Esta é uma plataforma DEMO sem dinheiro real</li>
            <li>✅ Todos os jogos rodam localmente no seu navegador</li>
            <li>✅ Nenhuma informação pessoal ou financeira é coletada</li>
            <li>✅ Use apenas para fins educacionais e de entretenimento</li>
          </ul>
        </Card>
      </Container>
    </div>
  );
}
