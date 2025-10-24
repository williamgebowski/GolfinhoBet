// Registro opcional de Service Worker

export function registerServiceWorker(): void {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
    return;
  }

  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("SW registrado:", registration.scope);
      })
      .catch((error) => {
        // Ignorar erro se sw.js não existir
        console.log("SW não registrado (opcional):", error.message);
      });
  });
}
