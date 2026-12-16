// 홈 화면 앱용 서비스 워커: 항상 인터넷에서 최신 파일을 먼저 받고(캐시 무시),
// 인터넷이 안 될 때만 마지막으로 받은 파일을 보여 준다.
const CACHE = 'toeic-quiz-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-store' })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
