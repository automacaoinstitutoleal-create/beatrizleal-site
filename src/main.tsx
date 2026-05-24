import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Auto-reload on stale dynamic import (Vite HMR cache mismatch após deploy/hot-update)
const isChunkLoadError = (msg: string) =>
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(
    msg
  );

const tryReload = () => {
  const KEY = "__chunk_reload_ts";
  const last = Number(sessionStorage.getItem(KEY) || 0);
  // evita loop: só recarrega 1x a cada 10s
  if (Date.now() - last > 10_000) {
    sessionStorage.setItem(KEY, String(Date.now()));
    window.location.reload();
  }
};

window.addEventListener("error", (e) => {
  if (e?.message && isChunkLoadError(e.message)) tryReload();
});
window.addEventListener("unhandledrejection", (e) => {
  const msg = e?.reason?.message || String(e?.reason || "");
  if (isChunkLoadError(msg)) tryReload();
});

createRoot(document.getElementById("root")!).render(<App />);
