self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'Dartverein Kirchschlag';
  const options = {
    body: data.body || 'Es gibt eine Neuigkeit im Vereinskalender.',
    icon: './DV_KIG LOGO_NEU.jpg',
    badge: './DV_KIG LOGO_NEU.jpg',
    data: { url: data.url || './' }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || './';
  event.waitUntil(clients.openWindow(targetUrl));
});