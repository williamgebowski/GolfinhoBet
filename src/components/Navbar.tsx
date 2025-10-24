import Link from "next/link";
import Container from "./Container";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition">
            <span className="text-2xl" role="img" aria-label="Golfinho">
              🐬
            </span>
            <span className="text-xl font-bold text-primary-600">Golfinho Bet</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary-600 font-medium transition"
            >
              Home
            </Link>
            <Link
              href="/demo"
              className="text-gray-700 hover:text-primary-600 font-medium transition"
            >
              Demo
            </Link>
            <Link
              href="/provably-fair"
              className="text-gray-700 hover:text-primary-600 font-medium transition"
            >
              Provably Fair
            </Link>
            <Link
              href="/responsible-gambling"
              className="text-gray-700 hover:text-primary-600 font-medium transition"
            >
              Jogo Responsável
            </Link>
          </div>
        </div>
      </Container>
    </nav>
  );
}
