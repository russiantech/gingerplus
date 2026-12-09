import { useEffect, useState } from "react";

interface BIPEvent extends Event { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> }
const KEY = "sr-install-dismissed";
const DAYS = 14;

const read = () => { try { return Number(localStorage.getItem(KEY) || 0); } catch { return 0; } };
const write = () => { try { localStorage.setItem(KEY, String(Date.now())); } catch { /* storage blocked */ } };
const standalone = () => window.matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone === true;
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isSafari = () => /safari/i.test(navigator.userAgent) && !/crios|fxios|edgios|chrome|android/i.test(navigator.userAgent);

/** Small dismissible "install the app" card. Android/desktop Chrome & Edge use the native prompt; iOS Safari shows Add-to-Home-Screen steps. */
export default function InstallPrompt() {
  const [evt, setEvt] = useState<BIPEvent | null>(null);
  const [iosHint, setIosHint] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!import.meta.env.PROD || standalone() || Date.now() - read() < DAYS * 864e5) return;
    const onPrompt = (e: Event) => { e.preventDefault(); setEvt(e as BIPEvent); setTimeout(() => setOpen(true), 8000); };
    const onInstalled = () => { setOpen(false); setEvt(null); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    let t: ReturnType<typeof setTimeout> | undefined;
    if (isIos() && isSafari()) { setIosHint(true); t = setTimeout(() => setOpen(true), 12000); }
    return () => { window.removeEventListener("beforeinstallprompt", onPrompt); window.removeEventListener("appinstalled", onInstalled); if (t) clearTimeout(t); };
  }, []);

  if (!open || (!evt && !iosHint)) return null;
  const close = () => { write(); setOpen(false); };
  const install = async () => { if (!evt) return; await evt.prompt(); await evt.userChoice.catch(() => undefined); write(); setOpen(false); setEvt(null); };

  return (
    <div className="install-card" role="dialog" aria-label="Install Southern Rose">
      <img src="/icons/icon-192.png" alt="" width={44} height={44} />
      <div className="flex-grow-1">
        <div className="fw-semibold">Install Southern Rose</div>
        {evt
          ? <div className="fs-xs text-muted">Add Ginger Plus to your home screen for faster ordering and order tracking.</div>
          : <div className="fs-xs text-muted">Tap <i className="ri-upload-2-line" aria-label="Share" /> Share, then <b>Add to Home Screen</b>.</div>}
      </div>
      {evt && <button className="btn btn-primary btn-sm rounded-pill px-3" onClick={install}>Install</button>}
      <button className="btn-close ms-1" aria-label="Not now" onClick={close} />
    </div>
  );
}
