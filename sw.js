// Service worker do aplicativo Gestão de Máquinas e Robôs de Solda.
// Só cuida dos arquivos do próprio aplicativo (mesma origem, GET).
// As chamadas de sincronização para o Apps Script (outra origem, POST)
// passam direto, sem cache.
const CACHE = "robos-solda-v1";
const ARQUIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ARQUIVOS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((chaves) => Promise.all(chaves.filter((c) => c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;

  // Página do aplicativo: tenta a rede primeiro (versão nova chega rápido)
  // e usa a cópia guardada se estiver sem internet.
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((resposta) => {
          const copia = resposta.clone();
          caches.open(CACHE).then((cache) => cache.put("./index.html", copia));
          return resposta;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Ícones e manifest: cópia guardada primeiro, rede como reserva.
  event.respondWith(
    caches.match(event.request).then((guardado) => guardado || fetch(event.request))
  );
});
