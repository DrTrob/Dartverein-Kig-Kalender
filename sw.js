self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
  let data = {
    title: 'Dartverein Kirchschlag',
    body: 'Neuer Eintrag im Vereinskalender',
    url: './'
  };

  if (event.data) {
    try {
      data = { ...data, ...event.data.json() };
    } catch (_err) {
      data.body = event.data.text();
    }
  }

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: './DV_KIG%20LOGO_NEU.jpg',
      badge: './DV_KIG%20LOGO_NEU.jpg',
      vibrate: [200, 100, 200],
      tag: 'dvk-kalender-push',
      renotify: true,
      data: { url: data.url || './' }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const scopeUrl = self.registration?.scope || self.location.origin;
  const targetUrl = new URL(event.notification.data?.url || './', scopeUrl).href;

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.startsWith(scopeUrl) && 'focus' in client) {
          client.postMessage({ type: 'OPEN_EVENT_URL', url: targetUrl });
          return client.focus();
        }
      }
      return clients.openWindow(targetUrl);
    })
  );
});
