// Sendet einen leeren Push an alle eingetragenen Handys. Der öffentliche Schlüssel steht in logic.js.
// Fehlen die Geheimnisse noch, endet das Skript ohne Fehler (keine Fehler-Mails von GitHub).
const fs = require('fs'), path = require('path'), webpush = require('web-push');
if (!process.env.VAPID_PRIVATE || !process.env.SUBSCRIPTION) { console.log('Noch nicht eingerichtet: Geheimnisse VAPID_PRIVATE und SUBSCRIPTION fehlen.'); process.exit(0); }
const pub = fs.readFileSync(path.join(__dirname, '..', 'logic.js'), 'utf8').match(/VAPID_PUBLIC = '([^']+)'/)[1];
webpush.setVapidDetails('https://github.com', pub, process.env.VAPID_PRIVATE.trim());
let subs = JSON.parse(process.env.SUBSCRIPTION); if (!Array.isArray(subs)) subs = [subs];
Promise.all(subs.map(s => webpush.sendNotification(s, '', { TTL: 3600 })
  .then(r => console.log('gesendet', r.statusCode)).catch(e => { console.error('Fehler', e.statusCode, e.body); process.exitCode = 1; })));
