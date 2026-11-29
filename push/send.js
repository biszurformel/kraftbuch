// Sendet einen leeren Push an alle eingetragenen Handys. Der öffentliche Schlüssel steht in logic.js.
const fs = require('fs'), path = require('path'), webpush = require('web-push');
const pub = fs.readFileSync(path.join(__dirname, '..', 'logic.js'), 'utf8').match(/VAPID_PUBLIC = '([^']+)'/)[1];
webpush.setVapidDetails('https://github.com', pub, process.env.VAPID_PRIVATE);
let subs = JSON.parse(process.env.SUBSCRIPTION || '[]'); if (!Array.isArray(subs)) subs = [subs];
Promise.all(subs.map(s => webpush.sendNotification(s, '', { TTL: 3600 })
  .then(r => console.log('gesendet', r.statusCode)).catch(e => { console.error('Fehler', e.statusCode, e.body); process.exitCode = 1; })));
