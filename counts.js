// 配記自動計數（2026-12-23）：所有顯示數字由頁面 DOM 實數，唔再人手維護。
// 顯示位以 data-pk-count="KEY" 標記；數到先寫入，數唔到（離線、結構缺失、計數為 0）
// 就保留 HTML 入面嘅靜態後備數字，唔會顯示 0 或 NaN。
// 計數規則：
//   tools             → tools.html 主格 #tools 入面 .card 嘅數目
//   articles          → articles.html 入面 .article-card 連結去 articles/*.html 嘅不重複連結數
//   articles-knowledge→ 同上，只計 data-type="knowledge" 嘅卡
//   articles-tutorial → 同上，只計 data-type="tutorial" 嘅卡
//   articles-lesson   → articles 總數 − knowledge − tutorial
//   knowledge         → knowledge.html 入面 .kb-latest/.kb-card/.kb-row 連去
//                       knowledge/*.html 嘅不重複連結數（即社福知識總篇數）
//   knowledge-cat-<slug> → knowledge.html 入面 data-kb-cat="<slug>" 嘅篇目數
//                       （分類 slug 沿用 knowledge-log 分類表：elderly/family/
//                       youth/rehab/medical/offender/psych/community/
//                       security/subsidy）
//                       （置頂卡冇 data-type：佢係 tips-02〈歡迎投稿〉，本身屬活動教案，
//                         用餘數計先會計得啱；新文章卡一律有 data-type，唔受影響）
// 來源頁唔係當前頁嗰陣（例如首頁），會 fetch 來源頁嚟數；當前頁就直接數自己，
// 避免數到首頁上面嘅精選／動向卡（佢哋唔係完整清單）。
(function () {
    'use strict';

    function distinctInCards(cards) {
        var seen = {}, n = 0, i, j, links, href;
        for (i = 0; i < cards.length; i++) {
            links = cards[i].querySelectorAll('a[href^="articles/"]');
            for (j = 0; j < links.length; j++) {
                href = links[j].getAttribute('href');
                if (href && !seen[href]) { seen[href] = 1; n++; }
            }
        }
        return n || null;
    }

    var COUNTERS = {
        'tools': function (doc) {
            var n = doc.querySelectorAll('#tools .card').length;
            return n || null;
        },
        'articles': function (doc) {
            var cards = doc.querySelectorAll('.article-card');
            if (!cards.length) return null;
            return distinctInCards(cards);
        },
        'articles-knowledge': function (doc) {
            var cards = doc.querySelectorAll('.article-card[data-type="knowledge"]');
            if (!cards.length) return null;
            return distinctInCards(cards);
        },
        'articles-tutorial': function (doc) {
            var cards = doc.querySelectorAll('.article-card[data-type="tutorial"]');
            if (!cards.length) return null;
            return distinctInCards(cards);
        },
        'knowledge': function (doc) {
            var items = doc.querySelectorAll('.kb-latest[href^="knowledge/"], .kb-card[href^="knowledge/"], .kb-row[href^="knowledge/"]');
            if (!items.length) return null;
            var seen = {}, n = 0, i, href;
            for (i = 0; i < items.length; i++) {
                href = items[i].getAttribute('href');
                if (href && !seen[href]) { seen[href] = 1; n++; }
            }
            return n || null;
        },
        'articles-lesson': function (doc) {
            var total = COUNTERS['articles'](doc);
            var k = COUNTERS['articles-knowledge'](doc);
            var t = COUNTERS['articles-tutorial'](doc);
            if (total == null || k == null || t == null) return null;
            var n = total - k - t;
            return n > 0 ? n : null;
        }
    };

    // 每個計數嘅來源頁（相對路徑）
    var SOURCE_PAGE = {
        'tools': 'tools.html',
        'articles': 'articles.html',
        'articles-knowledge': 'articles.html',
        'articles-tutorial': 'articles.html',
        'articles-lesson': 'articles.html'
    };

    // 社福知識分類計數：slug 清單同 knowledge-log 分類表一致，
    // 新分類只要喺 knowledge.html 卡片加 data-kb-cat 並喺呢度加 slug 就自動有數。
    var KB_CATS = ['elderly', 'family', 'youth', 'rehab', 'medical', 'offender', 'psych', 'community', 'security', 'subsidy'];
    KB_CATS.forEach(function (slug) {
        COUNTERS['knowledge-cat-' + slug] = function (doc) {
            var n = doc.querySelectorAll('[data-kb-cat="' + slug + '"]').length;
            return n || null;
        };
        SOURCE_PAGE['knowledge-cat-' + slug] = 'knowledge.html';
    });
    SOURCE_PAGE['knowledge'] = 'knowledge.html';

    var docCache = {}; // page -> Promise<Document|null>
    function loadDoc(page) {
        if (!docCache[page]) {
            docCache[page] = fetch(page, { credentials: 'same-origin' })
                .then(function (r) { return r.ok ? r.text() : null; })
                .then(function (html) {
                    if (!html) return null;
                    return new DOMParser().parseFromString(html, 'text/html');
                })
                .catch(function () { return null; });
        }
        return docCache[page];
    }

    function resolveCount(key) {
        var counter = COUNTERS[key];
        if (!counter) return Promise.resolve(null);
        var page = SOURCE_PAGE[key];
        var here = location.pathname.split('/').pop() || 'index.html';
        if (page === here) {
            var local = null;
            try { local = counter(document); } catch (e) { local = null; }
            return Promise.resolve(local);
        }
        if (!page) return Promise.resolve(null);
        return loadDoc(page).then(function (doc) {
            if (!doc) return null;
            try { return counter(doc); } catch (e) { return null; }
        });
    }

    function apply() {
        var keys = {}, i, els, ms;
        els = document.querySelectorAll('[data-pk-count]');
        for (i = 0; i < els.length; i++) keys[els[i].getAttribute('data-pk-count')] = 1;
        ms = document.querySelectorAll('[data-pk-count-meta]');
        for (i = 0; i < ms.length; i++) keys[ms[i].getAttribute('data-pk-count-meta')] = 1;
        Object.keys(keys).forEach(function (k) {
            resolveCount(k).then(function (n) {
                if (n == null) return; // 數唔到：保留後備數字
                var spots = document.querySelectorAll('[data-pk-count="' + k + '"]');
                for (var j = 0; j < spots.length; j++) spots[j].textContent = String(n);
                var metas = document.querySelectorAll('[data-pk-count-meta="' + k + '"]');
                for (var m = 0; m < metas.length; m++) {
                    var tpl = metas[m].getAttribute('data-pk-template');
                    if (tpl) metas[m].setAttribute('content', tpl.replace('{n}', String(n)));
                }
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', apply);
    } else {
        apply();
    }
})();
