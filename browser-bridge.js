import { createClient } from "@supabase/supabase-js";
import { createCloud } from "./cloud-client.cjs";
import { version } from "./package.json";
const isWebApp = !window.desktop && !window.chrome?.webview;
if (isWebApp) {
  document.documentElement.classList.add("web-app");
  if (window.isSecureContext && "serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js").catch((error) => {
        console.warn("Nosotros no pudo preparar el acceso sin conexión.", error.name);
      });
    });
  }
}
if (!window.desktop) {
  const callbacks = {};
  const emit = (name, value) =>
    (callbacks[name] || []).forEach((fn) => fn(value));
  const host = (op, values = {}) =>
    window.chrome?.webview?.postMessage({ op, ...values });
  window.desktop = {
    getVersion: async () => version,
    openMedia: (url) =>
      window.chrome?.webview
        ? host("open-media", { url })
        : window.open(url, "_blank", "noopener"),
    window: (action) => host("window", { action }),
    widget: async (on) => {
      host("widget", { on });
      document.body.classList.toggle("widget-mode", on);
      return on;
    },
    notify: (title, body) => host("notify", { title, body }),
    on: (name, fn) => (callbacks[name] ??= []).push(fn),
    cloud: createCloud(createClient, emit),
  };
}
