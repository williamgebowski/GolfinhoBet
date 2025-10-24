import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <Container>
        <div className="py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-sm text-gray-600 font-semibold">
                ⚠️ DEMO — Sem valor monetário
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Plataforma educacional. Nenhum dinheiro real envolvido.
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => {
                  if ("serviceWorker" in navigator) {
                    alert("PWA: Adicione à tela inicial pelo menu do navegador");
                  }
                }}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium transition"
                aria-label="Instalar aplicativo"
              >
                📱 Instalar App
              </button>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 text-center">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} Golfinho Bet (Demo). Apenas para fins educacionais.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
