/**
 * joegxu.com contact form -> xu@xucapitalllc.com
 *
 * Runs as a Google Apps Script web app in your own Google account and
 * sends with your own Gmail. No third-party form service.
 *
 * Deploy: script.google.com -> New project -> paste this file ->
 *   Deploy -> New deployment -> type "Web app"
 *   Execute as: Me    Who has access: Anyone
 * Copy the web app URL (ends in /exec) into CONTACT_ENDPOINT in pelicanconf.py.
 */

const TO = 'xu@xucapitalllc.com';
const MAX_PER_HOUR = 20; // simple flood guard

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Spam trap: a hidden field real people never fill in.
  if (p._honey) return reply_('ok');

  const name = clean_(p.name, 100);
  const email = clean_(p.email, 200);
  const message = clean_(p.message, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply_('invalid');
  }

  // Flood guard: cap how many messages can arrive per hour.
  const cache = CacheService.getScriptCache();
  const count = Number(cache.get('count') || 0);
  if (count >= MAX_PER_HOUR) return reply_('busy');
  cache.put('count', String(count + 1), 3600);

  MailApp.sendEmail({
    to: TO,
    replyTo: email,
    name: 'joegxu.com contact form',
    subject: 'New message from joegxu.com: ' + name,
    htmlBody:
      '<p><b>Name:</b> ' + esc_(name) + '<br>' +
      '<b>Email:</b> ' + esc_(email) + '</p>' +
      '<p style="white-space:pre-wrap">' + esc_(message) + '</p>',
  });
  return reply_('ok');
}

// Lets you open the /exec URL in a browser to check it is deployed.
function doGet() {
  return reply_('contact form endpoint is running');
}

function clean_(v, max) {
  return String(v || '').trim().slice(0, max);
}

function esc_(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function reply_(status) {
  return ContentService.createTextOutput(JSON.stringify({ status: status }))
    .setMimeType(ContentService.MimeType.JSON);
}
