/* Kraftbuch – Service Worker: offline nutzbar + tägliche Fokus-Mitteilung */
importScripts('katalog.js', 'logic.js');
var S = null;
const CACHE = 'kraftbuch-v3';
const FILES = ['./', './index.html', './katalog.js', './logic.js', './koerper.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './badge-96.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
// Netz zuerst (Updates kommen sofort an), ohne Netz aus dem Speicher.
// Nur fehlerfreie Antworten werden gespeichert – ein Serverfehler (z. B. 503) überschreibt nie die gute Kopie.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const ausSpeicher = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }
    return ausSpeicher().then(m => m || r);
  }).catch(ausSpeicher));
});
// GitHub schickt nur einen leeren Weckruf – der Text entsteht hier aus den Daten auf dem Handy
self.addEventListener('push', e => {
  e.waitUntil(idbGet().then(st => {
    let m = { title: 'Kraftbuch', body: 'Zeit für einen Blick auf dein Training.' };
    try { if (st) { S = ergaenze(st); m = mitteilungHeute(today()); } } catch (err) {}
    return self.registration.showNotification(m.title, { body: m.body, icon: 'icon-192.png', badge: 'badge-96.png', tag: 'fokus', renotify: true });
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus() : clients.openWindow('./')));
});
