/* Portfólio offline (PWA simples) — cache das páginas principais.
   Estratégia: rede primeiro para HTML e PDF (currículo/resumo sempre atuais quando há internet),
   cache como reserva offline; estáticos em cache primeiro. */
const CACHE = "portfolio-v2-20261224";
const CORE = [
  "./",
  "./index.html",
  "./glossario.html",
  "./changelog.html",
  "./favicon.svg",
  "./manifest.webmanifest",
  "./assets/curriculo-eric-rocha.pdf?v=20261224",
  "./assets/curriculo-eric-rocha-en.pdf?v=20261224",
  "./assets/resumo-eric-rocha.pdf?v=20261224",
  "./assets/resumo-eric-rocha-en.pdf?v=20261224"
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.allSettled(CORE.map((url) => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isFresh = req.mode === "navigate" ||
    (req.headers.get("accept") || "").includes("text/html") || url.pathname.endsWith(".pdf");
  if (isFresh) {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy));
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true })
          .then((hit) => hit || (req.mode === "navigate" ? caches.match("./index.html") : Response.error()))
      )
    );
    return;
  }
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || network;
    })
  );
});
