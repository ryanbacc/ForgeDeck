/* ForgeDeck — service worker : appli hors ligne.
   Le bloc entre les marqueurs est réécrit par tools/build.py : ne pas le modifier à la main.
   La version change dès qu'un fichier de l'appli change, ce qui déclenche la mise à jour sur le téléphone. */

// <build>
const VERSION = "1741f67f9b9f";
const PRECACHE = [
  "./",
  "data/cards.json",
  "data/widget.json",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon.svg",
  "icons/maskable-512.png",
  "icons/maskable.svg",
  "index.html",
  "js/app.js",
  "js/graphes.js",
  "js/progress.js",
  "js/schemas.js",
  "js/widgets.js",
  "manifest.webmanifest",
  "style.css",
  "theme.css",
  "vendor/fonts/chakra-petch-latin-500-normal.woff2",
  "vendor/fonts/chakra-petch-latin-700-normal.woff2",
  "vendor/fonts/fonts.css",
  "vendor/fonts/inter-latin-400-normal.woff2",
  "vendor/fonts/inter-latin-500-normal.woff2",
  "vendor/fonts/inter-latin-600-normal.woff2",
  "vendor/fonts/inter-latin-700-normal.woff2",
  "vendor/fonts/jetbrains-mono-latin-400-normal.woff2",
  "vendor/fonts/jetbrains-mono-latin-600-normal.woff2",
  "vendor/fonts/stix-two-text-latin-400-italic.woff2",
  "vendor/fonts/stix-two-text-latin-400-normal.woff2",
  "vendor/katex/contrib/auto-render.min.js",
  "vendor/katex/fonts/KaTeX_AMS-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2",
  "vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2",
  "vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Main-Bold.woff2",
  "vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2",
  "vendor/katex/fonts/KaTeX_Main-Italic.woff2",
  "vendor/katex/fonts/KaTeX_Main-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2",
  "vendor/katex/fonts/KaTeX_Math-Italic.woff2",
  "vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2",
  "vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2",
  "vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Script-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Size1-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Size2-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Size3-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Size4-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2",
  "vendor/katex/katex.min.css",
  "vendor/katex/katex.min.js"
];
// </build>

const CACHE = `forgedeck-${VERSION}`;
const CARDS = "data/cards.json";

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(PRECACHE.map(u => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("forgedeck-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Cartes : réseau d'abord (nouvelles cartes dès qu'il y a du réseau), cache sinon.
  if (url.pathname.endsWith(CARDS)) {
    event.respondWith(networkFirst(req, 4000));
    return;
  }
  // Page : toujours l'index de l'appli, depuis le cache si hors ligne.
  if (req.mode === "navigate") {
    event.respondWith(caches.match("index.html").then(r => r || fetch(req)));
    return;
  }
  // Le reste (scripts, styles, polices, icônes) : cache d'abord.
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});

async function networkFirst(req, timeoutMs) {
  const cache = await caches.open(CACHE);
  try {
    const res = await Promise.race([
      fetch(req, { cache: "no-cache" }),
      new Promise((_, reject) => setTimeout(() => reject(new Error("délai")), timeoutMs))
    ]);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    throw new Error("cartes indisponibles hors ligne");
  }
}
