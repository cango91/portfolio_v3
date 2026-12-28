// GTAG bootstrap kept out of index.html so the IW10 payload carries only this
// async stub. Queue the config now, but defer the external library until the
// visitor interacts or the browser is idle.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-DFWZWR80MF');

(function () {
var loaded = false;
var idleTimer;
var events = ['pointerdown', 'keydown', 'touchstart'];
function loadAnalytics() {
if (loaded) return;
loaded = true;
window.clearTimeout(idleTimer);
events.forEach((event) => window.removeEventListener(event, loadAnalytics));
var s = document.createElement('script');
s.src = 'https://www.googletagmanager.com/gtag/js?id=G-DFWZWR80MF';
s.async = true;
document.head.appendChild(s);
}
events.forEach((event) => window.addEventListener(event, loadAnalytics, { passive: true }));
// Give first paint a head start; requestIdleCallback can otherwise run immediately.
idleTimer = window.setTimeout(function () {
if ('requestIdleCallback' in window) {
window.requestIdleCallback(loadAnalytics, { timeout: 1000 });
} else {
loadAnalytics();
}
}, 2000);
})();