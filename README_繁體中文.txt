AI Hub 個人版 1.0
===================

這是一個「AI 官方入口管理器」，不是 AI API 聚合器。
不會呼叫 AI API、不要求你提供各家 AI 密碼，也不會把聊天內容送到本專案伺服器。

功能
----
1. 集中顯示多家 AI 官方網站入口
2. 搜尋與分類
3. 收藏常用服務（存在目前瀏覽器 localStorage）
4. 可安裝為 PWA（需透過 HTTPS 網址部署）
5. 介面可快取；前往 AI 網站仍需網路

重要限制
--------
- 點擊服務會開啟官方網站新分頁；iPhone 上可能切換至 Safari 或官方 App。
- 各服務登入、訂閱、聊天及資料處理由該服務自行管理。
- 不會把不同服務的訂閱合併，也不會自動同步對話。
- 網站可能調整網址、登入政策或阻擋內嵌；本版不嘗試繞過限制。
- Meta AI / Muse：本版先放 Meta AI 官方入口 https://www.meta.ai/。Muse 的產品名稱、地區供應與獨立 App 入口可能變動，請以 Meta 官方頁面及 App Store 當下資訊為準。
- 收藏只存在同一瀏覽器/裝置；清除瀏覽器資料可能清除收藏。

在 Windows 電腦測試（最簡單）
-----------------------------
方法 A：VS Code Live Server
1. 安裝 Visual Studio Code：https://code.visualstudio.com/
2. 解壓縮 ZIP，使用 VS Code 開啟 ai-hub 資料夾。
3. 在 VS Code 擴充功能搜尋並安裝「Live Server」。
4. 對 index.html 按右鍵，選 Open with Live Server。
5. 瀏覽器會開啟本機網站，測試搜尋、分類、收藏和各 AI 入口。

方法 B：Python 本機伺服器
1. 安裝 Python 3（若已安裝可略過）。
2. 在 ai-hub 資料夾空白處按右鍵，開啟終端機。
3. 輸入：py -m http.server 8000
4. 電腦瀏覽器開啟：http://localhost:8000

讓 iPhone 安裝使用
-----------------
要讓 iPhone 從外部網路安裝 PWA，需要把整個資料夾部署到 HTTPS 靜態網站空間。
可使用 GitHub Pages（公開儲存庫）或 Cloudflare Pages 等靜態託管服務。
注意：若使用公開 GitHub Pages，網站程式碼是公開的；本專案沒有密碼或 API Key，但不要把私人資料放進專案。
部署完成後：
1. iPhone 用 Safari 開啟 HTTPS 網址。
2. 點分享按鈕。
3. 選「加入主畫面」。
4. 從主畫面啟動 AI Hub。

資安提醒
--------
- 只透過本專案內列出的官方網域登入；若網址有疑慮，先不要輸入密碼。
- 不要把 AI 帳密、驗證碼或 API Key 貼進 AI Hub。
- 不要使用來路不明的瀏覽器擴充功能、代理或「免費 API」。
- PWA 入口管理無法保證 AI 服務端的隱私；仍需自行查看各服務的隱私設定。
- 本版不使用分析追蹤、不設後端、不儲存聊天內容。

專案檔案
--------
index.html             主畫面
styles.css             介面樣式
app.js                 AI 清單、搜尋、收藏
manifest.webmanifest   PWA 設定
sw.js                  離線快取
icon.svg               App 圖示
README_繁體中文.txt    本說明
