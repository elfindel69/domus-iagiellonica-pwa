import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "@/App";
import "@/globals.css";

createRoot(document.getElementById("root")!).render(<StrictMode><App/></StrictMode>);

// Offline support where the host allows service workers (GitHub Pages, any HTTPS host).
// Sandboxed viewers such as a Claude artifact refuse registration; the site works the same without it.
if ("serviceWorker" in navigator && window.isSecureContext && window.self === window.top) {
  navigator.serviceWorker.register("./sw.js").catch(() => undefined);
}
