import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { useEffect } from "react";
import { registerServiceWorker } from "@/lib/register-sw";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    registerServiceWorker();
  }, []);

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Component {...pageProps} />
      </main>
      <Footer />
    </>
  );
}
