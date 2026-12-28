// 인터넷이 되면 새 버전을, 안 되면 저장해 둔 게임을 보여 줌
const C = "tokkaengi-1", FILES = ["./", "manifest.webmanifest", "icon-180.png", "icon-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok || r.type === "opaque") { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); } return r; }).catch(async () => (await caches.match(e.request, {ignoreSearch: true})) || (e.request.mode === "navigate" ? caches.match("./") : Response.error())));
});
