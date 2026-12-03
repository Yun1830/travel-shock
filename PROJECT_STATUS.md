# Travel Shock — Codex 交接
更新：2026-12-03

## 商業目標
3Y Digital Studio 旗下旅遊工具品牌，長期目標每月半被動收入 NT$30,000（非保證）。新增營運預算每月 NT$1,000；任何付費須先取得業主同意。優先免費實用工具、SEO、KKday 分潤，後續評估 eSIM、廣告及數位商品。

## 基礎設施
- GitHub: Yun1830/travel-shock
- 開發分支: preview/3y-travel-tools
- 備份: backup/pre-3y-20261203
- main 與 Vercel 原站保留，不修改。
- 正式網域 www.travel-shock.win，Cloudflare DNS，未授權切換。
- Cloudflare Worker: travel-shock-preview；業主已連接 GitHub 並將 Production branch 設為開發分支。
- Cloudflare 測試站：https://travel-shock-preview.johnny24342466.workers.dev
- Build: npm run build；Deploy: npx wrangler deploy；root: /
- Vercel Hobby 不作商業營運；保留備援。Cloudflare 免費方案為目標。

## 已完成
- 備份與獨立開發分支。
- app/tools/exchange/page.tsx 海外刷卡現金比較器（手動匯率、手續費、回饋及上限；非即時匯率）。
- app/result/page.tsx 新版 Klook 導購改 KKday，CID 23850；實際訂單歸因待驗證。
- next.config.ts 靜態 export；wrangler.jsonc 指向 out，設定 HTML 路由與 404。
- 測試版停用 GA、設定 noindex；正式版需另行恢復合適設定。
- 初始 Cloudflare 路由設定提交：8245fb26d968869d4715cf5f0aaf37d8b8b1dcce。
- ChatGPT 未直接取得 Cloudflare 管理權限；不要要求使用者貼 token。

## 2026-12-03 接手驗收與修正

- 起點為開發分支 `affafbf`，工作樹乾淨。Cloudflare 舊版首頁、結果頁（含 query）、比較器回應 HTTP 200，未知路徑回應 404。Chrome 320／390／1440 CSS px 通過首頁送出、結果重新整理與比較器基本邊界。
- 依賴升級至 Next.js / ESLint 設定 16.5.0、React / React DOM 19.2.9，移除未使用的 GA 套件並更新 lockfile。乾淨 `npm ci` 通過，稽核由 17 項降至 0 項已知漏洞；`npm run lint`、`npm run build` 與 `git diff --check` 通過，`out` 包含首頁、結果、刷卡比較器及 404。
- Windows 本機的 Turbopack 子程序無法建立 loopback 連線。標準建置指令改用 Webpack，並改用系統字型以移除建置時對 Google Fonts 的依賴。測試站維持 `noindex, nofollow`；新比較器有獨立頁名與摘要。
- 國旅預算以晚數 + 1 算天數，保留舊網址 `days` 的晚數語意。支援當日來回、兩邊分開設房數及兒童加床，逐晚套用週五至週日住宿倍率，往返交通、當地交通與餐飲採相同口徑。預設兩人一房、兒童機票八折、餐飲與當地交通兩邊相同；各費用可以修改並隨網址分享。結果不再自動呼叫外部匯率服務，頁面連到手動匯率工具。
- 首頁與結果頁已加入刷卡比較器入口。提高手機表單控制高度、改善窄螢幕排版，並攔截刷卡計算中的出界數值。新版靜態產物在 320／390／1440 CSS px 通過 Chrome 回歸，涵蓋房數、兒童加床、跨平日與週末、舊網址、非正常參數、0 晚、費用改成 0、剪貼簿分享、導覽、回饋上限 0／空白、換幣、無效回饋率及數值溢出。原生分享面板仍待實機驗證。
- 結果頁加入導購揭露，頁尾說明網址包含的行程資料並連到 KKday 隱私政策。用 [KKday 聯盟公開條款](https://kkpartners.kkday.com/term/agreements) 確認 CID 是專屬追蹤參數；瀏覽器測試確認兩個連結都帶 CID 23850。當時尚未查核官方後台，第二階段補上查核結果。

## Cloudflare 新版驗收

- 功能提交：[`17a2f2d`](https://github.com/Yun1830/travel-shock/commit/17a2f2dd0cd603da794d1aef1f86a0bf110363fb)（`preview/3y-travel-tools`）。GitHub 的 `Workers Builds: travel-shock-preview` 已完成且成功。
- 公開 Worker 新版以 Chrome 320／390／1440 CSS px 重跑回歸，三組均通過。驗證首頁 `noindex`、結果頁直接開啟與重新整理、自訂費用與分享連結還原、Web Share API 參數（模擬）與剪貼簿、比較器輸入邊界、404、橫向溢出及頁面執行錯誤。
- 已查閱 [Cloudflare 自助服務條款](https://www.cloudflare.com/terms/) 的免費服務與資料限制。比較器輸入匯率、手續費與回饋條件，不收集卡號或付款資料，導購前往 KKday。

## 第二階段：旅遊工具與 KKday

- 2026-12-03 已登入 KKpartners，在「帳戶資料 → 網站資訊」確認 `www.travel-shock.win` 對應 CID `23850`，狀態 `Approved`，平台欄為 Instagram、Threads。正式網域以及 workers.dev 是否可依現有平台登記投放導購，仍需向 KKpartners 核對；目前未修改任何後台登記。
- 「推廣工具 → 專屬連結」成功產出 [東京地鐵券官方分潤網址](https://www.kkday.com/zh-tw/product/5989-24-48-72-hr-tokyo-subway-ticket-japan?cid=23850)。此結果證實 CID 可產生連結；實際訂單歸因待驗證，本階段未建立交易。後台報告可按 CID 與期間查看點擊數、商品轉換率、訂單及結帳。依 [KKday 合作協議](https://kkpartners.kkday.com/term/agreements)，聯盟連結追蹤期為 30 天，其他聯盟連結可能覆蓋歸因。
- 首頁改為交通票券、行程預算、海外支付分類。國旅工具移至 `/tools/trip-budget`；原有 `/result` 分享參數及 `/tools/exchange` 保留。新增 `/privacy`，各頁有獨立標題、摘要、canonical 及可讀取的導覽，測試站維持 `noindex, nofollow`。
- 新增 `/tools/tokyo-subway`。以第一趟適用乘車啟用單張券，計算超出效期的單次車資及全部單次車資。依 2026-12-03 查核的 [東京 Metro 官方票價](https://www.tokyometro.jp/en/ticket/travel/index.html) 與 [聯合調價公告](https://www.tokyometro.jp/news/images_h/metroNews260130_g05.pdf)，2026-03-14 起成人 ¥1,000／¥1,500／¥2,000，兒童 ¥500／¥750／¥1,000。只計 Metro 與都營地下鐵範圍。混合行程請輸入適用區間的實際車資；折扣轉乘填實付票價。
- 本機 `npm run build`、`npm run lint`、`git diff --check` 通過；票價運算驗證 24／48／72 小時分界、亂序輸入及兒童票。Chrome 320／390／1440 CSS px 通過導覽、地鐵券回本與同價、排除不適用交通、空白與無效輸入、成人／兒童切換、舊工具、隱私政策、重整、404、橫向溢出和 noindex 驗證。功能提交 [`c7d0c3e`](https://github.com/Yun1830/travel-shock/commit/c7d0c3e45d8b275b0577abc8ad5cf9eb08c75566) 的 Workers Builds 成功，並在[公開預覽](https://travel-shock-preview.johnny24342466.workers.dev/tools/tokyo-subway)對 320／390／1440 CSS px 重跑同一組瀏覽器測試，全部通過。瀏覽器驗證官方導購網址及揭露，未點擊導購或建立訂單。

### 免費導購點擊追蹤規劃

1. 使用同一個已核准 CID，從 KKpartners 官方產生器以 UD1 指定固定工具代碼（例如 `TokyoSubway`、`TripBudget`），以 UD2 指定固定版位（例如 `Purchase`、`Destination`）。標籤採英文或數字，僅描述頁面與版位。實作時照錄後台產出的完整網址，勿在標籤加入行程、費用、帳戶或裝置資料。
2. 待確認網站平台資格後，用後台「點擊數」按 CID 和日期驗證 UD1／UD2 是否可篩選或匯出；對照訂單與結帳報表，區分點擊、已歸因訂單及入帳佣金。避免測試下單；若後台沒有標籤粒度，再評估 Cloudflare 免費額度內的第一方彙總點擊事件。若採用第一方事件，只記工具、版位與日期，並在啟用前更新隱私政策。
3. 測試版使用已驗證的原始官方連結，未對瀏覽器啟用額外點擊收集或新增服務。正式上線前補齊營運者隱私聯絡管道與保留政策。

## 下一步（依序）

1. 核對 KKpartners 所列平台是否涵蓋正式網站及預覽網域，按上列計畫確認報表標籤粒度及實際歸因。
2. 免費評估 eSIM 比較工具與聯盟方案，先確認資料可靠性與歸因方式。
3. 正式發布前驗收實機分享、聯盟歸因、隱私及合作條款，檢查正確的 canonical、網站地圖及索引設定，取得業主核准後再排正式發布。

## 權限界線
可在開發分支開發、測試、提交。不得修改 main、刪除備份、切換 DNS/正式網域、停用 Vercel、公開正式商業版本、購買或升級服務，除非業主明確批准。不得提交密鑰。若與 ChatGPT 交替工作，每次先拉取最新分支並更新本文件。
