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
                        <a href="${PUIKEI_BASE}sector.html" class="menu-item ${isSector}">社福動向</a>
                        <a href="${PUIKEI_BASE}knowledge.html" class="menu-item ${isKnowledge}">社福知識</a>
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
