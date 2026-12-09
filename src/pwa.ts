/** Registers the service worker (production only). Updates are picked up on the next page load — never force-reloaded mid-checkout. */
export function registerServiceWorker() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").then((reg) => {
      setInterval(() => reg.update().catch(() => undefined), 60 * 60 * 1000);   // look for a new version hourly while the app stays open
    }).catch(() => undefined);
  });
}
