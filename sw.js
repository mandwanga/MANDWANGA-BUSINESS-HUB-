
self.addEventListener("push", function (event) {
  let data = {};
  try { data = event.data.json(); } catch (e) {
    data = { title: "MandwangaHub", body: event.data ? event.data.text() : "Oda mpya imeingia" };
  }
  const title = data.title || "🔴 Oda mpya MandwangaHub";
  const options = {
    body: data.body || "Bonyeza kuiona",
    vibrate: [200, 100, 200, 100, 300],
    tag: data.tag || "mandwangahub-oda",
    renotify: true,
    requireInteraction: true,
    data: { url: data.url || "https://mandwanga.github.io/MANDWANGA-BUSINESS-HUB-/" }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const url = event.notification.data.url;
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (const client of list) {
      if (client.url.startsWith(url) && "focus" in client) return client.focus();
    }
    return clients.openWindow(url);
  }));
});
self.addEventListener("install", function (event) { self.skipWaiting(); });
self.addEventListener("activate", function (event) { event.waitUntil(clients.claim()); });
