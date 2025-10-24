import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="pt-BR">
      <Head>
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="description" content="Golfinho Bet - Jogos demo client-side sem dinheiro real" />
        
        {/* PWA */}
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        
        {/* OpenGraph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Golfinho Bet (Demo)" />
        <meta property="og:description" content="Jogos demo client-side sem dinheiro real" />
        <meta property="og:image" content="/icon-512.png" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
