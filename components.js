/* =========================================
   配記 Pui-Kei - 全站共用組件庫 (Web Components)
   ========================================= */

// 部署基底路徑：由本檔案自身位置推導，令站內連結喺 puikei.com（根目錄）同 GitHub Pages 預覽（/test/ 子路徑）都正確
const PUIKEI_BASE = new URL('.', document.currentScript.src).pathname;

// 1. 全站主導航列
class PuiKeiNav extends HTMLElement {
    connectedCallback() {
        const currentPath = window.location.pathname;
        const isSector = currentPath.includes('sector.html') ? 'active' : '';
        const isData = currentPath.includes('data.html') ? 'active' : '';
        const isWall = currentPath.includes('community.html') ? 'active' : '';
        const isKnowledge = currentPath.includes('knowledge') ? 'active' : '';
        const isFav = currentPath.includes('favorites.html') ? 'active' : '';
        const isTools = currentPath.includes('tools.html') || currentPath.includes('/widgets/') ? 'active' : '';
        const isArticles = currentPath.includes('articles.html') || currentPath.includes('/articles/') ? 'active' : '';
        const isAbout = currentPath.includes('about.html') ? 'active' : ''; // ✨ 新增：判斷關於我們

        this.innerHTML = `
            <nav class="top-navbar">
                <div class="nav-container">
                    <a href="${PUIKEI_BASE}index.html" class="nav-logo">
                        <img src="${PUIKEI_BASE}logo.png" alt="配記 Logo">
                    </a>
                    <div class="nav-links">
                        <a href="${PUIKEI_BASE}tools.html" class="menu-item ${isTools}">小工具</a>
                        <a href="${PUIKEI_BASE}articles.html" class="menu-item ${isArticles}">文章專欄</a>
                        <a href="${PUIKEI_BASE}knowledge.html" class="menu-item ${isKnowledge}">社福知識</a>
                        <a href="${PUIKEI_BASE}sector.html" class="menu-item ${isSector}">社福動向</a>
                        <a href="${PUIKEI_BASE}data.html" class="menu-item ${isData}">數據圖</a>
                        <a href="${PUIKEI_BASE}community.html" class="menu-item ${isWall}">數碼趣聞</a>
                        <a href="${PUIKEI_BASE}favorites.html" class="menu-item ${isFav}">我的最愛 <span id="navFavCount" style="display:inline-block; min-width:20px; text-align:center; background:#C22744; color:#fff; border-radius:999px; font-size:0.78rem; font-weight:700; padding:1px 6px; vertical-align:2px;">0</span></a>
                        <a href="${PUIKEI_BASE}about.html" class="menu-item ${isAbout}">關於我們</a>
                        <a href="https://forms.gle/JYqK8oKGhbNr4m3x5" target="_blank" rel="noopener noreferrer" class="menu-item">許願池</a>
                    </div>
                </div>
            </nav>
        `;
    }
}

// 2. 全站頁尾
class PuiKeiFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="site-footer" style="text-align:center; padding:40px; color:#94A3B8; font-size:0.9rem; border-top: 1px solid #E2E8F0;">
                <nav aria-label="頁尾導覽" style="display:flex; justify-content:center; flex-wrap:wrap; gap:18px; margin-bottom:16px;">
                    <a href="${PUIKEI_BASE}about.html" style="color:#64748B;">關於配記</a>
                    <a href="https://buymeacoffee.com/ypkd" target="_blank" rel="noopener noreferrer" style="color:#64748B;">贊助我們</a>
                    <a href="${PUIKEI_BASE}privacy.html" style="color:#64748B;">私隱政策</a>
                    <a href="${PUIKEI_BASE}contact.html" style="color:#64748B;">聯絡我們</a>
                    <a href="https://forms.gle/JYqK8oKGhbNr4m3x5" target="_blank" rel="noopener noreferrer" style="color:#64748B;">聯絡／許願</a>
                </nav>
                <p>© 2026 Puikei. All rights reserved.</p>
            </footer>
        `;
    }
}

// 3. 小工具專用懸浮導航列
class WidgetNav extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <div class="top-nav-layer" style="position: absolute; top: 20px; left: 20px; right: 20px; display: flex; justify-content: space-between; z-index: 100; pointer-events: none;">
                <a href="../tools.html" class="nav-btn" style="pointer-events: auto; background: rgba(255, 255, 255, 0.6); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #1e293b; text-decoration: none; padding: 10px 20px; border-radius: 50px; font-weight: 600; box-shadow: 0 4px 15px rgba(0,0,0,0.05); transition: 0.2s;"><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style="flex:none; vertical-align:-2px;"><rect x="3" y="3" width="8" height="8" rx="2.5" fill="#1B75BC"/><rect x="13" y="3" width="8" height="8" rx="2.5" fill="#38BDF8"/><rect x="3" y="13" width="8" height="8" rx="2.5" fill="#38BDF8"/><rect x="13" y="13" width="8" height="8" rx="2.5" fill="#1B75BC"/></svg> 小工具</a>
                <button class="nav-btn" onclick="document.getElementById('modal').classList.add('show')" style="pointer-events: auto; background: rgba(255, 255, 255, 0.6); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #1e293b; border: none; padding: 10px 20px; border-radius: 50px; font-weight: 600; cursor: pointer; transition: 0.2s;">ℹ️ 說明書</button>
            </div>
        `;
    }
}

// 4. 小工具說明書彈窗外殼
class WidgetModal extends HTMLElement {
    connectedCallback() {
        const innerContent = this.innerHTML; 
        this.innerHTML = `
            <div class="modal-overlay" id="modal" style="position: fixed; inset: 0; background: rgba(0,0,0,0.4); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); display: none; justify-content: center; align-items: center; z-index: 1000; padding: 20px;">
                <div class="modal-content" style="background: rgba(255, 255, 255, 0.95); color: #1e293b; padding: 30px; border-radius: 24px; max-width: 500px; width: 100%; box-shadow: 0 25px 50px rgba(0,0,0,0.2);">
                    <h2 style="color: #0066FF; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">ℹ️ 工具說明書</h2>
                    <div class="modal-custom-content" style="line-height: 1.6; margin-bottom: 20px;">
                        ${innerContent}
                    </div>
                    <button onclick="document.getElementById('modal').classList.remove('show')" style="background: #1e293b; color: white; border: none; padding: 12px; border-radius: 12px; width: 100%; font-size: 1.1rem; font-weight: bold; cursor: pointer;">明白，開始！</button>
                </div>
            </div>
        `;
    }
}

// 註冊所有自訂標籤
customElements.define('pui-kei-nav', PuiKeiNav);
customElements.define('pui-kei-footer', PuiKeiFooter);
customElements.define('widget-nav', WidgetNav);
customElements.define('widget-modal', WidgetModal);

// 我的最愛數量徽章
document.addEventListener('DOMContentLoaded', function () {
    try {
        var n = JSON.parse(localStorage.getItem('puikei_favorites') || '[]').length;
        var el = document.getElementById('navFavCount');
        if (el) el.textContent = n;
    } catch (e) {}
});

// 5. 手機版底部浮動 Dock — 由首頁擴展至全站主要頁面（BY 2026-12-10）
// 小工具頁面（/widgets/）唔加：佢哋有自己嘅懸浮導航，而且 youthcorner 絕對唔可以掂。
// 首頁已有自己嘅 dock（偵測到 .pkb-bar 就跳過），唔會重複。
document.addEventListener('DOMContentLoaded', function () {
    try {
        var path = window.location.pathname;
        if (path.indexOf('/widgets/') !== -1) return;
        if (document.querySelector('.pkb-bar')) return;
        var items = [
            ['index.html', '首頁', '<path d="M3 11.2 12 4l9 7.2"/><path d="M5.5 9.8V20h13V9.8"/>'],
            ['tools.html', '小工具', '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'],
            ['articles.html', '文章', '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 8.5h6M9 12.5h6M9 16.5h4"/>'],
            ['knowledge.html', '社福知識', '<path d="M12 6.5C10.5 5 8.2 4.5 4.5 4.5v13c3.7 0 6 .5 7.5 2 1.5-1.5 3.8-2 7.5-2v-13c-3.7 0-6 .5-7.5 2z"/><path d="M12 6.5v13"/>'],
            ['sector.html', '社福動向', '<circle cx="12" cy="12" r="2"/><path d="M7.7 7.7a6.1 6.1 0 0 0 0 8.6M16.3 7.7a6.1 6.1 0 0 1 0 8.6M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/>'],
            ['community.html', '數碼趣聞', '<path d="M12 3.5 13.9 10 20.5 12 13.9 14 12 20.5 10.1 14 3.5 12 10.1 10z"/>'],
            ['favorites.html', '收藏', '<path d="M12 20.3C7 16.4 3.5 13.1 3.5 9.4 3.5 6.6 5.6 4.5 8.3 4.5c1.5 0 3 .8 3.7 2 .7-1.2 2.2-2 3.7-2 2.7 0 4.8 2.1 4.8 4.9 0 3.7-3.5 7-8.5 10.9z"/>']
        ];
        var active = -1;
        if (/knowledge/.test(path)) active = 3;
        else if (/sector\.html/.test(path)) active = 4;
        else if (/community\.html/.test(path)) active = 5;
        else if (/favorites\.html/.test(path)) active = 6;
        else if (/tools\.html/.test(path)) active = 1;
        else if (/articles\.html|\/articles\//.test(path)) active = 2;
        else if (/index\.html/.test(path) || /\/$/.test(path)) active = 0;
        var css = '.pkb-bar{display:none}@media (max-width:760px){body{padding-bottom:calc(88px + env(safe-area-inset-bottom,0px))}.pkb-bar{display:flex;position:fixed;left:8px;right:8px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:1000;background:rgba(255,255,255,.97);border:1px solid #E2E8F0;border-radius:22px;box-shadow:0 10px 28px rgba(15,23,42,.16);padding:6px 2px;justify-content:space-around}.pkb-item{display:flex;flex-direction:column;align-items:center;gap:2px;flex:1 1 0;min-width:0;padding:5px 0;border-radius:12px;color:#64748B;text-decoration:none;font-size:.6875rem;font-weight:700;white-space:nowrap;letter-spacing:0;line-height:1.15}.pkb-item svg{width:24px;height:24px}.pkb-item.on{color:#0066FF}.nav-links{display:none!important}.nav-container{justify-content:center}}';
        var st = document.createElement('style');
        st.textContent = css;
        document.head.appendChild(st);
        var nav = document.createElement('nav');
        nav.className = 'pkb-bar';
        nav.setAttribute('aria-label', '手機版主選單');
        var html = '';
        items.forEach(function (it, i) {
            html += '<a class="pkb-item' + (i === active ? ' on' : '') + '" href="' + PUIKEI_BASE + it[0] + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + it[2] + '</svg><span>' + it[1] + '</span></a>';
        });
        nav.innerHTML = html;
        document.body.appendChild(nav);
    } catch (e) {}
});
