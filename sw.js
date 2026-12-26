
self.addEventListener("push", function (event) {
  let data = {};

  if (event.data) {
    try {
      data = event.data.json();
    } catch (error) {
      data = {
        body: event.data.text()
      };
    }
  }

  const title = data.title || "Soft Dream Beds 🩷";

  const options = {
    body: data.body || "Naya bed upload hua hai. Dekhne ke liye click karein!",
    icon: "./soft-dream-beds-favicon-96-1.png",
    badge: "./soft-dream-beds-favicon-96-1.png",
    data: {
      url: data.url || "./"
    }
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();

  const url = event.notification.data?.url || "./";

  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(function (windowClients) {
      for (const client of windowClients) {
        if ("focus" in client) {
          return client.focus();
        }
      }

      return clients.openWindow(url);
    })
  );
});
