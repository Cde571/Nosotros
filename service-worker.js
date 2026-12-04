self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

const offlinePage = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#181818">
    <title>Nosotros. · Sin conexión</title>
    <style>
      body { background: #181818; color: #f2e5d0; font: 1rem/1.5 system-ui; padding: 2rem 1.25rem; }
      main { max-width: 30rem; margin: 12vh auto; }
      a { color: #e0b38d; }
    </style>
  </head>
  <body>
    <main>
      <h1>Estás sin conexión</h1>
      <p>Conéctate a internet para volver a abrir su espacio compartido.</p>
      <a href="./">Volver a intentar</a>
    </main>
  </body>
</html>`;

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate" || event.request.method !== "GET") return;
  event.respondWith(fetch(event.request).catch(() => new Response(offlinePage, {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'",
    },
  })));
});
