/* Service worker: l'app funziona anche senza connessione.
   Ad ogni pubblicazione cambia VERSION, così il telefono scarica i file nuovi. */
const VERSION = "v37-2026-12-20";
const SHELL = `shell-${VERSION}`, MEDIA = "media-v1";
// poster sostituiti in questa versione: la copia vecchia salvata sul telefono va buttata
const PURGE = ["ponyo","lilo","donnie","sirenetta","totoro","standbyme","terminator","oz","frankenstein","monello","bugslife"].map(i => `posters/${i}.jpg`);
const SHELL_FILES = ["./", "index.html", "css/app.css", "css/v2.css", "js/films.js", "js/app.js", "manifest.webmanifest",
  "icons/icon-192.png", "icons/apple-touch-icon.png", "corti/atlas.jpg",
  "atlas/a0.jpg", "atlas/a1.jpg", "atlas/a2.jpg", "atlas/a3.jpg", "atlas/a4.jpg", "atlas/a5.jpg", "atlas/a6.jpg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("shell-") && k !== SHELL).map(k => caches.delete(k))))
    .then(() => caches.open(MEDIA)).then(c => c.keys().then(reqs => Promise.all(reqs.filter(r => PURGE.some(p => r.url.endsWith("/" + p))).map(r => c.delete(r)))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  const media = /\/(posters|registi|temi)\//.test(url.pathname) || url.hostname.endsWith("gstatic.com") || url.hostname.endsWith("googleapis.com");
  if (media) {
    // immagini e font: dalla memoria se ci sono, altrimenti dalla rete (e poi si conservano)
    e.respondWith(caches.open(MEDIA).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok || res.type === "opaque") c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin === location.origin) {
    // pagina, codice e atlanti: prima la rete (per avere sempre l'ultima versione), senza connessione la copia salvata
    e.respondWith(fetch(req).then(res => { if (res.ok) caches.open(SHELL).then(c => c.put(req, res.clone())); return res; })
      .catch(() => caches.match(req).then(hit => hit || caches.match("index.html"))));
  }
});
