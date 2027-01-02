// 配記 service worker — 離線支援（PWA）
// 策略：頁面/CSS/JS 用 network-first（有網睇最新版，無網用快取）；圖片用 cache-first。
// 只處理同源 GET 請求；第三方請求（字體、廣告）一律放行唔經手。
const CACHE = 'puikei-v125';
const CORE = [
  "./",
  "./index.html",
  "./about.html",
  "./articles/tips-01.html",
  "./articles/tips-02.html",
  "./articles/tips-03.html",
  "./articles/tips-04.html",
  "./articles/tips-05.html",
  "./articles/tips-06.html",
  "./articles/tips-07.html",
  "./articles/tips-08.html",
  "./articles/tips-09.html",
  "./articles/tips-10.html",
  "./articles/tips-11.html",
  "./articles/tips-12.html",
  "./articles/tips-13.html",
  "./articles/tips-14.html",
  "./articles/tips-15.html",
  "./articles/tips-16.html",
  "./articles/tips-17.html",
  "./articles/tips-18.html",
  "./articles/tips-19.html",
  "./articles/tips-20.html",
  "./articles/tips-21.html",
  "./articles/tips-22.html",
  "./articles/tips-23.html",
  "./articles/tips-24.html",
  "./articles/tips-25.html",
  "./articles/tips-26.html",
  "./articles/tips-27.html",
  "./articles/tips-28.html",
  "./articles/tips-29.html",
  "./articles/tips-30.html",
  "./articles/tips-31.html",
  "./articles/tips-32.html",
  "./articles/tips-33.html",
  "./articles/tips-34.html",
  "./articles/tips-35.html",
  "./articles/tips-36.html",
  "./articles/tips-37.html",
  "./articles/tips-38.html",
  "./articles/tips-39.html",
  "./articles/tips-40.html",
  "./articles/tips-41.html",
  "./articles/tips-42.html",
  "./articles/tips-43.html",
  "./articles/tips-44.html",
  "./articles/tips-45.html",
  "./privacy.html",
  "./contact.html",
  "./sector.html",
  "./data.html",
  "./tools.html",
  "./articles.html",
  "./community.html",
  "./knowledge.html",
  "./knowledge/2026-12-04-food-bank.html",
  "./knowledge/2026-12-05-lump-sum-grant.html",
  "./knowledge/2026-12-05-cssa-history.html",
  "./knowledge/2026-12-06-health-care-voucher.html",
  "./knowledge/2026-12-06-ifsc.html",
  "./knowledge/2026-12-07-ccsv.html",
  "./knowledge/2026-12-08-wfa.html",
  "./knowledge/2026-12-09-cdf.html",
  "./knowledge/2026-12-10-community-care-fund.html",
  "./knowledge/2026-12-11-nsccp.html",
  "./knowledge/2026-12-12-iccmw.html",
  "./knowledge/2026-12-13-rcsv.html",
  "./knowledge/2026-12-14-ascp.html",
  "./knowledge/2026-12-15-icysc.html",
  "./knowledge/2026-12-16-foster-care.html",
  "./knowledge/2026-12-17-eetc.html",
  "./knowledge/2026-12-18-dsc.html",
  "./knowledge/2026-12-19-sheltered-workshop.html",
  "./knowledge/2026-12-20-school-social-work.html",
  "./knowledge/2026-12-21-medical-social-work.html",
  "./knowledge/2026-12-22-ping-wo-fund.html",
  "./knowledge/2026-12-23-street-sleepers.html",
  "./knowledge/2026-12-24-sccc.html",
  "./knowledge/2026-12-25-day-care.html",
  "./knowledge/2026-12-26-fcpsu.html",
  "./knowledge/2026-12-27-ihcs.html",
  "./knowledge/2026-12-28-oala.html",
  "./knowledge/2026-12-29-probation-cso.html",
  "./knowledge/2026-12-30-ethnic-minorities.html",
  "./knowledge/2026-12-31-adoption.html",
  "./knowledge/2027-01-01-decc-nec.html",
  "./knowledge/2027-01-02-disability-allowance.html",
  "./images/knowledge-cssa.jpg",
  "./images/knowledge-lsg.jpg",
  "./images/knowledge-food-bank.jpg",
  "./images/knowledge-hcv.jpg",
  "./images/knowledge-ifsc.jpg",
  "./images/knowledge-ccsv.jpg",
  "./images/knowledge-wfa.jpg",
  "./images/knowledge-cdf.jpg",
  "./images/knowledge-ccf.jpg",
  "./images/knowledge-nsccp.jpg",
  "./images/knowledge-iccmw.jpg",
  "./images/knowledge-rcsv.jpg",
  "./images/knowledge-ascp.jpg",
  "./images/knowledge-icysc.jpg",
  "./images/knowledge-foster-care.jpg",
  "./images/knowledge-eetc.jpg",
  "./images/knowledge-dsc.jpg",
  "./images/knowledge-sheltered.jpg",
  "./images/knowledge-schoolsw.jpg",
  "./images/knowledge-medicalsw.jpg",
  "./images/knowledge-pingwo.jpg",
  "./images/knowledge-street-sleepers.jpg",
  "./images/knowledge-sccc.jpg",
  "./images/knowledge-daycare.jpg",
  "./images/knowledge-fcpsu.jpg",
  "./images/knowledge-ihcs.jpg",
  "./images/knowledge-oala.jpg",
  "./images/knowledge-probation.jpg",
  "./images/knowledge-ethnic.jpg",
  "./images/knowledge-adoption.jpg",
  "./images/knowledge-decc.jpg",
  "./images/knowledge-da.jpg",
  "./images/photo-tips-16.jpg",
  "./images/photo-tips-17.jpg",
  "./images/photo-tips-18.jpg",
  "./images/photo-tips-19.jpg",
  "./images/photo-tips-20.jpg",
  "./images/photo-tips-21.jpg",
  "./images/photo-tips-22.jpg",
  "./images/photo-tips-23.jpg",
  "./images/photo-tips-24.jpg",
  "./images/photo-tips-25.jpg",
  "./images/photo-tips-26.jpg",
  "./images/photo-tips-27.jpg",
  "./images/photo-tips-28.jpg",
  "./images/photo-tips-29.jpg",
  "./images/photo-tips-30.jpg",
  "./images/photo-tips-31.jpg",
  "./images/photo-tips-32.jpg",
  "./images/photo-tips-33.jpg",
  "./images/photo-tips-34.jpg",
  "./images/photo-tips-35.jpg",
  "./images/photo-tips-36.jpg",
  "./images/photo-tips-37.jpg",
  "./images/photo-tips-38.jpg",
  "./images/photo-tips-39.jpg",
  "./images/photo-tips-40.jpg",
  "./images/photo-tips-41.jpg",
  "./images/photo-tips-42.jpg",
  "./images/photo-tips-43.jpg",
  "./images/photo-tips-44.jpg",
  "./images/photo-tips-45.jpg",
  "./images/body-tips-12.jpg",
  "./images/body-tips-13.jpg",
  "./images/body-tips-14.jpg",
  "./images/body-tips-15.jpg",
  "./images/diagram-tips-12.jpg",
  "./images/fun-001.jpg",
  "./images/fun-002.jpg",
  "./images/fun-003.jpg",
  "./images/fun-004.jpg",
  "./images/fun-005.jpg",
  "./images/fun-006.jpg",
  "./images/fun-007.jpg",
  "./favorites.html",
  "./widgets/widget-shell.css",
  "./widgets/vendor/xlsx.full.min.js",
  "./widgets/vendor/tailwind.min.js",
  "./widgets/vendor/phaser.min.js",
  "./widgets/vendor/lucide.min.js",
  "./widgets/vendor/react.production.min.js",
  "./widgets/vendor/react-dom.production.min.js",
  "./widgets/vendor/babel.min.js",
  "./widgets/vendor/html-to-image.min.js",
  "./widgets/tiles/Regular/Man1.svg",
  "./widgets/tiles/Regular/Man2.svg",
  "./widgets/tiles/Regular/Man3.svg",
  "./widgets/tiles/Regular/Man4.svg",
  "./widgets/tiles/Regular/Man5.svg",
  "./widgets/tiles/Regular/Man6.svg",
  "./widgets/tiles/Regular/Man7.svg",
  "./widgets/tiles/Regular/Man8.svg",
  "./widgets/tiles/Regular/Man9.svg",
  "./widgets/tiles/Regular/Pin1.svg",
  "./widgets/tiles/Regular/Pin2.svg",
  "./widgets/tiles/Regular/Pin3.svg",
  "./widgets/tiles/Regular/Pin4.svg",
  "./widgets/tiles/Regular/Pin5.svg",
  "./widgets/tiles/Regular/Pin6.svg",
  "./widgets/tiles/Regular/Pin7.svg",
  "./widgets/tiles/Regular/Pin8.svg",
  "./widgets/tiles/Regular/Pin9.svg",
  "./widgets/tiles/Regular/Sou1.svg",
  "./widgets/tiles/Regular/Sou2.svg",
  "./widgets/tiles/Regular/Sou3.svg",
  "./widgets/tiles/Regular/Sou4.svg",
  "./widgets/tiles/Regular/Sou5.svg",
  "./widgets/tiles/Regular/Sou6.svg",
  "./widgets/tiles/Regular/Sou7.svg",
  "./widgets/tiles/Regular/Sou8.svg",
  "./widgets/tiles/Regular/Sou9.svg",
  "./widgets/tiles/Regular/Ton.svg",
  "./widgets/tiles/Regular/Nan.svg",
  "./widgets/tiles/Regular/Shaa.svg",
  "./widgets/tiles/Regular/Pei.svg",
  "./widgets/tiles/Regular/Chun.svg",
  "./widgets/tiles/Regular/Hatsu.svg",
  "./widgets/tiles/Regular/Haku.svg",
  "./widgets/HKtwmjapp.html",
  "./widgets/HKtwmjrule.html",
  "./widgets/breathe.html",
  "./widgets/bubble-icebreaker.html",
  "./widgets/color-tracker.html",
  "./widgets/coming-soon.html",
  "./widgets/draw.html",
  "./widgets/game_artifact.html",
  "./widgets/game_memory.html",
  "./widgets/group.html",
  "./widgets/life-pulse.html",
  "./widgets/luckydraw.html",
  "./widgets/mindmap.html",
  "./widgets/mood-palette.html",
  "./widgets/neon-aim-matrix.html",
  "./widgets/ppt_prompt.html",
  "./widgets/reaction.html",
  "./widgets/redactor.html",
  "./widgets/relax001.html",
  "./widgets/scoreboard.html",
  "./widgets/social-cue-tuner.html",
  "./widgets/soundboard.html",
  "./widgets/traffic.html",
  "./widgets/visual-timer.html",
  "./widgets/photo-scrubber.html",
  "./widgets/pdf-merge.html",
  "./widgets/now-next-board.html",
  "./widgets/phone-list-cleaner.html",
  "./widgets/csv-encoding-fixer.html",
  "./widgets/genogram-maker.html",
  "./images/thumbs-genogram-maker.svg",
  "./widgets/number-bomb.html",
  "./images/thumbs-number-bomb.svg",
  "./widgets/copy-watermark.html",
  "./images/thumbs-copy-watermark.svg",
  "./widgets/aac-card-board.html",
  "./images/thumbs-aac-card-board.svg",
  "./widgets/whatsapp.html",
  "./widgets/whiteboard.html",
  "./widgets/worry-shredder.html",
  "./widgets/youthcorner.html",
  "./style.css",
  "./components.js",
  "./counts.js",
  "./guard.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(CORE.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isImage = req.destination === 'image' || /\.(png|jpe?g|webp|gif|svg|ico)$/i.test(url.pathname);

  if (isImage) {
    // cache-first：圖入咗快取就唔使再上網
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) => {
        if (hit) return hit;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // network-first：有網用最新版並順手更新快取；無網用快取頂上
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((hit) => {
          if (hit) return hit;
          if (req.mode === 'navigate') return caches.match('./index.html');
          return Response.error();
        })
      )
  );
});
