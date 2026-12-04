# Travel Shock — Codex 交接
更新：2026-12-04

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

## 第三階段：正式上線準備（2026-12-03）

- 以 GitHub 與本機比對確認基準為 `715d0a0`，`PROJECT_STATUS.md` 的 Git blob 相同。本階段變更保留在本機預覽分支工作樹。
- 預設靜態輸出 `out/` 維持 `noindex, nofollow`，robots 允許讀取該標記，sitemap 沒有公開網址且 robots 不宣告 sitemap。顯式指定 `TRAVEL_SHOCK_SEO=production` 才匯出正式候選產物 `out-production/`。首頁、三個工具與隱私頁同時列入正式 sitemap 並採正式網站自身 canonical。`/result` 保持 noindex、排除 sitemap，未把帶行程資訊的結果 URL 當成索引入口。
- 本機預覽建置成功。Windows 在原工作目錄以行內環境變數建置正式候選時曾發生 `EPERM`，改於獨立本機目錄建置成功，該目錄的正式環境變數不影響預覽工作樹。`scripts/verify-seo.mjs` 通過兩份實際產物的標題、摘要、canonical、robots、sitemap、結果頁及 404 檢查。正式服務的 HTTP 標頭、轉址、Search Console 與索引仍待核准發布後查核。
- 本機預覽及現行 Cloudflare 測試站的 Chromium 320／390／1440 CSS px 回歸通過，含工具導覽、時間分界、結果頁重整、404、橫向溢出與 noindex。320／390 使用行動視窗和觸控模擬；加跑本階段分享測試時瀏覽器 loopback 連線遭環境拒絕，未重驗分享。iOS／Android 原生分享面板、系統日期與時間選擇器、鍵盤及實機 WebKit 仍待驗收。
- 隱私頁補上營運者與隱私聯絡說明，正式公開的營運者名稱、專用聯絡管道、資料處理與保留期間、權利申請方式及政策生效日待業主確認。現有 KKday 聯盟揭露保留並在隱私頁補充交易、外部資料處理與歸因說明。
- [正式上線檢查清單與回復方案](RELEASE_CHECKLIST.md) 包含環境核對、正式 SEO 驗收、待填欄位和版本／路由回復。KKday UD1／UD2 固定代碼整理於同檔；等網站平台資格及報表查詢或匯出能力確認後再啟用，實際訂單歸因仍待確認。未發布第三階段、未修改正式／預覽部署，也未新增追蹤。

## 第四階段：品牌整合與正式營運準備（2026-12-03）

- 業主確認母品牌 3Y Digital Studio、營運署名 Johnny.Y、專用營運信箱 `3ydigitalstudio@gmail.com`。Travel Shock 新增品牌介紹、聯絡與隱私說明、Blogger 入口及兩篇公開文章推薦。品牌名稱不表示公司登記；正式政策的資料保留與生效日待確認。
- 已登入 Blogger 查核文章、標籤、公開 SEO、版面及內建流量。Contempo Light 原始佈景的 XML 已下載並驗證，備份留於 Git 儲存庫外。文章／頁面／留言的 Google Takeout 匯出已可下載，但需要帳戶重新驗證，待取得 ZIP 後核對完整性。Blogger 公開版面、文章和永久連結維持現況。
- [Blogger 改版與內容計畫](BLOGGER_PLAN.md) 記錄五大分類、手機與導覽、公共里長紀錄分離、兩站雙向導流、既文更新及十篇未發布選題，並附 Search Console、GA4、AdSense 的分階段規劃。
- KKday 已從登入後台核對 CID 23850 點擊報表提供 CID、期間與合計，未見 UD1／UD2 篩選或可驗證的標籤資料。平台仍需 KKpartners 核准正式網站／Blogger／測試網域的適用資格；沒有啟用 UD1／UD2 及新增分析服務。
- 第三階段本機 SEO 與上線檢查設定納入本階段預覽提交。正式候選產物保留於本機，`main` 與正式網域不在這次預覽部署範圍。
- 本機預覽及正式候選建置、SEO 產物驗證與 lint 均通過。功能提交 [`4aceb88`](https://github.com/Yun1830/travel-shock/commit/4aceb8810de6e027b55e9593df0aa618e2f21f29) 的 Workers Builds 成功。Chrome 320／390／1440 CSS px 於本機及 [Cloudflare 預覽](https://travel-shock-preview.johnny24342466.workers.dev) 通過品牌、專用信箱、Blogger 推薦網址、隱私頁、舊工具、404、noindex 與窄版排版回歸。正式候選未發布。

## Blogger 版面審核與備份查核（2026-12-04）

- 原始 Contempo Light 主題備份已保存於 Git 外，XML 可解析。Google Takeout 內容匯出已建立，已通過帳戶驗證並到達 Google 的 ZIP 下載網址，但瀏覽器以 `ERR_BLOCKED_BY_CLIENT` 阻擋下載。本機尚未取得 ZIP，文章、草稿、頁面及留言的完整性尚待驗證。
- 已以原始 Contempo Light 製作本機候選 Blogger 佈景，新增手機優先品牌首頁、五大分類導覽與只出現在首頁的 Travel Shock 測試工具入口。候選 XML 可解析，保留原有 Blogger 區段及小工具（含文章區）。本機獨立預覽在 Chromium 320／390／1440px 查核五類入口、兩篇公開文章、工具入口與橫向溢出，均通過。Blogger 的佈景實際渲染與標籤頁仍待測。
- 正式套用前記錄 2 篇公開文章、11 篇草稿、留言基線及兩篇公開文章永久連結。取得業主核准後，於隔離的 Blogger 測試環境驗證主題、標籤、首頁、原永久連結、搜尋、留言與手機，確認小工具可回復。安排正式套用時逐步補分類標籤，空分類待有公開文章才對外宣告，工具入口待正式站核准再換正式網址。里長紀錄不放商業導購。候選佈景和原始備份留在本機，正式 Blogger 版面與草稿均未更動。

### Blogger 版面核准前查核（2026-12-04）

- 業主授權暫緩 Takeout ZIP 完整內容備份。停止目前的驗證及下載重試，將取得與核對 ZIP 列為日後補辦，原始佈景 XML 保留作為版面回復用。
- 逐一比對 Blogger 命名空間的 21 個區段／小工具，XML 設定均與原主題相同。候選僅加入 CSS、分類導覽及首頁介紹，不包含內容匯入或編輯。先前的 23 個計數混入了非 Blogger HTML 區段，以此次命名空間限定結果為準。
- 已提供本機預覽，待業主確認。核准後只套用主題，並核對手機、電腦、分類導覽、Travel Shock 預覽連結，以及文章、草稿、留言與公開永久連結基線。版面異常時使用原始主題 XML 回復並重驗。

### Blogger 套用嘗試（2026-12-04）

- 業主已核准套用，並要求降低制式設計感。本機候選移除大漸層與卡片框，改用第一人稱簡介。已透過 Windows 原生檔案選擇器提交修正版 XML，Blogger 回報「無法還原主題」，未提供驗證細節。公開首頁仍為原版且兩條永久連結仍在，後台仍有 2 篇已發布、11 篇草稿及 0 篇垃圾桶。原始備份保留，無須執行回復。新版上線、分類及手機驗收待處理。

## 第五階段：正式上線前驗收（2026-12-04）

- 公開 Blogger 首頁仍為原版，兩篇公開文章的永久連結仍在。先保留現況，改版與 Takeout ZIP 不阻擋 Travel Shock。正式網域 HTTPS 可開啟舊版國旅計算機；本階段未切換。
- 正式候選隱藏兩個 KKday 分潤區塊，預覽維持原展示。已核對 CID 23850 的 Approved 記錄與 Instagram／Threads 平台資訊；網站資格仍待官方明確確認，UD1／UD2 與 GA4 不啟用。
- 正式候選及預覽建置、lint、差異檢查和 SEO 產物驗證通過。正式產物查核營運聯絡 `3ydigitalstudio@gmail.com`、兩個分潤區塊停用、未載入 GA。隱私頁列明 Johnny.Y／3Y Digital Studio 和隱私聯絡方式；正式生效日、資料保留及實際收件需業主確認。
- [正式上線檢查清單](RELEASE_CHECKLIST.md) 已加入 Cloudflare DNS／Worker 切換與回復步驟、免費工具現場驗收、Search Console、GA4 及業主操作清單。正式 DNS 快照、正式 Worker、對外部署及 Search Console 仍待授權，無付費變更。

## 跨裝置交接（2026-12-04）

- GitHub 的開發分支是程式碼與非機密交接唯一主要來源。請從 [AGENTS.md](AGENTS.md) 開始；[SETUP.md](SETUP.md) 提供 Windows 安裝、GitHub 驗證與保留未提交工作的同步流程，[TASKS.md](TASKS.md) 和 [DECISIONS.md](DECISIONS.md) 分別記待辦與決策，[BUSINESS_PLAN.md](BUSINESS_PLAN.md) 記錄 Drive 與營運規劃。
- 本次只更新文件，保留 RELEASE_CHECKLIST 和 BLOGGER_PLAN。基準為第五階段 `903aeff`；正式免費工具候選的既有測試證據保留。新筆電安裝與 Drive 建資料夾／搬檔尚未執行。
- 正式發佈仍須業主確認隱私生效日、保留與刪除方式、營運信箱受理及 Cloudflare 權限與切換窗口。Blogger 改版、KKday、GA4 與 Takeout 可留待首發後。

## 第二台 Windows 筆電接手驗收（2026-12-04）

- 乾淨 clone 並以 fast-forward 規則同步 `preview/3y-travel-tools`，受測提交為 `a3eb110`，與交接基準一致。Git 2.56.0.windows.4、Node.js 24.13.0（24 LTS）、npm 11.6.2 可執行。經業主同意安裝官方 GitHub CLI 2.106.1 可攜版，下載檔 SHA-256 與官方發行資訊一致。
- `npm ci` 安裝成功，稽核回報 0 項已知漏洞。`npm run lint`、`npm run build` 及 `node scripts/verify-seo.mjs preview` 通過。
- `npm run dev -- --webpack --hostname 127.0.0.1 --port 3000` 啟動成功。首頁、三個工具、隱私及帶參數的結果頁 HTTP 200，未知路徑 HTTP 404。Windows Chrome 驗證首頁進入國旅工具、送出台南及日期、結果頁還原與重新整理，未收到頁面 JavaScript 例外。
- GitHub 連線帳戶及儲存庫讀取已確認。兩次 GitHub CLI 裝置驗證均在 GitHub 核准，本機 Windows 執行環境拒絕建立 GitHub CLI 設定目錄，因此 CLI 登入未能持久化。本次文件透過已登入的 GitHub 連線同步。
- Next.js 開發伺服器啟動時會附加框架規則至 `AGENTS.md`。已核對並移除本次自動產生的段落，保留專案原始內容。手機 GitHub 讀取、iOS／Android 實機及其他工具完整互動回歸另待驗收。
- 驗收文件置於獨立交接分支 `handoff/windows-laptop-20261204`，以避免觸發目前的 Cloudflare 公開預覽自動部署。桌機尚未提交的工作由原裝置保留。

### GitHub CLI 登入保存複驗（2026-12-04）

- `GH_CONFIG_DIR` 未設定；`APPDATA` 與 `USERPROFILE` 都是有效的現有目錄。原本缺少預設的 `%APPDATA%\GitHub CLI`，已用目前使用者權限建立並通過寫入測試。沿用上層資料夾權限，不需管理員權限或調整安全政策。
- 業主完成新的裝置驗證。另開 PowerShell 程序執行 `gh auth status --hostname github.com`，確認 `Yun1830` 仍為有效登入，憑證由 Windows 認證管理員保存，設定檔未發現明文 Token 欄位。
- 以本機 `gh repo view` 確認可存取 `Yun1830/travel-shock`，帳戶的儲存庫權限為 `ADMIN`。本次只更新獨立交接分支的驗收紀錄。

## 第六階段：正式上線與變現準備（2026-12-04）

- 業主確認營運信箱可收件、政策在正式新版上線日起生效，客服信件原則上結案後保留 180 天。業主授權驗收通過後切換 `www`，並確認 CID `23850` 及 Instagram、Threads、獨立網站、Blogger 平台資料已補齊。
- 已將筆電交接提交 `cb4181d` 整合至第六階段。檢查可見 Codex 工作階段及 Cloudflare Worker 清單，未發現其他正式部署。正式 `www` 與 apex 仍可開啟舊站，已在 Git 外保存 Cloudflare DNS、路由及 TLS 回復資料。
- 候選程式 `018d487` 已完成隱私權利、180 天保留與聯盟揭露，正式首發維持免費工具。預覽保留由官方產生的東京地鐵券連結並驗證 CID；台南十鼓及日本 eSIM 已準備版位，等待營運帳戶產生的兩條專屬網址。商品及標籤見 [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md)。
- Windows 靜態匯出原會讓部分 Next.js 導覽資產回傳 404。建置現在補齊瀏覽器請求的點分隔檔名。Lint、兩種靜態建置與 SEO、Wrangler 本機路由、Chrome 390／1440 CSS px 導覽與三個工具交互都通過。預覽有正確東京連結，正式候選沒有導購連結。手機實機、KKday 報表歸因及正式網域切換後驗收仍待完成。
- Search Console 已備妥 Domain property、DNS TXT 及正式 sitemap 步驟。目前 apex 沒有 Google 驗證 TXT。此階段準備工作新增支出 NT$0，沒有測試訂單或已核對的佣金。

### 正式切換及外部查核（2026-12-04）

- `www.travel-shock.win` 已切至 Cloudflare `travel-shock-production`。正式資產對應 Git `515f8ec`、Worker 版本 `9604136d-bfae-4d45-aa62-ccc6bff03ca9`。Worker 已綁定正式自訂網域與憑證，未使用 workers.dev 或版本公開預覽。Vercel 及 apex DNS 保留，apex 仍由 Vercel 回應 HTTP 307 並轉到 `www`。原 `www` CNAME 的回復資料保存在 Git 外。
- 外部 HTTPS 查核通過。首頁、三項工具、隱私、帶參數結果、robots、sitemap、代表資產回傳 200，未知路徑回 404。五個索引頁 canonical 正確並列於 sitemap，結果頁保持 noindex 且未列入 sitemap。正式頁無 GA 或聯盟導購，預覽仍為 noindex。
- 公開預覽與正式網域以 Chrome 390／1440 CSS px 重跑首頁至國旅結果、重整、刷卡回饋邊界、東京地鐵示例及聯絡連結。Cloudflare Speed Brain 的瀏覽器投機預取被 Worker 拒絕，回傳帶 `cf-speculation-refused` 的 503；正常導覽與資產請求通過。iOS Safari／Android Chrome 實機及原生分享待補驗。
- Cloudflare 開發分支的 Workers Builds 已成功，測試版核對東京地鐵券 CID `23850` 與揭露。獨立 release 分支的自動分支預覽因現有專案未啟用 Workers Previews 而停止，未影響指定開發分支的固定測試站。
- 正式政策於本日上線生效。Search Console 的 Domain property／TXT 驗證及 sitemap 提交仍待營運 Google 帳戶操作；正式 XML 已驗證。首發新增成本 NT$0。

## Search Console、KKday 與東京地鐵攻略（2026-12-04）

- 營運 Google 帳戶已透過手動 DNS 驗證取得 `travel-shock.win` 網域資源擁有權。Cloudflare 只新增一筆根網域 Google TXT，TTL Auto。初次驗證查不到 TXT，重試成功。
- Search Console 明確確認已提交 `https://www.travel-shock.win/sitemap.xml`。報表詳情仍顯示「無法讀取 Sitemap」、探索 0 頁。Chrome 直接開啟同一公開 HTTPS XML 成功，內容有首頁、三個工具及隱私共五條。待重查 Google 擷取狀態，收錄尚未確認。
- 業主登入後，在 KKpartners「推廣工具 → 專屬連結」使用 `www.travel-shock.win-23850` 產生兩條官方網址，已核對 KKday 商品頁、CID、UD1／UD2。兩個版位為台南結果頁十鼓 21264（`TripBudget`／`Domestic`）與日圓刷卡試算下方日本 eSIM 574620（`Exchange`／`JapanEsim`），連結見 [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md)。提交 `6f550a0` 把官方原始網址設為預覽建置預設值，正式建置一律關閉。
- 本機元件渲染查核通過：台南與日圓顯示正確連結、可見分潤揭露及 `sponsored noopener noreferrer`；其他目的地、美元與正式模式不顯示相關版位。Vercel 分支建置通過，但預覽需登入。Windows 靜態匯出重試遇目錄寫入 EPERM；公開 Cloudflare 預覽仍未顯示新連結，Worker 管理頁顯示目前帳戶無權存取，待確認新版本建置與瀏覽器回歸。正式導購待授權，未建單、未驗證佣金歸因，新增費用 NT$0。
- 已交付 Johnny.Y 署名的繁中東京地鐵券完整草稿與 SEO 欄位，另存於本次工作輸出。已比對 Metro 及都營官方票價、效期和適用區間。Blogger 未寫入或發布。新增支出 NT$0。實機測試由業主進行。

## 正式站啟用 KKday 導購（2026-12-04）

- 業主已授權。以 `TRAVEL_SHOCK_SEO=production` 搭配 `TRAVEL_SHOCK_KKDAY=1` 建置提交 `33daf6b` 的正式資產。本機為避開 Windows 平行寫入錯誤，建置時僅將 Next.js 的 worker 數設為 1。正式產物共 77 個檔案，通過 TypeScript、SEO 產物檢查及 Chrome 兩個新版位回歸。
- 透過 Cloudflare Dashboard 部署到既有 `travel-shock-production`，新版本 `4ef09578`，流量 100%、狀態 Ready。回復版本 `9604136d`。正式自訂網域維持 `www.travel-shock.win`。
- 正式站以 Chrome 核對東京地鐵券、台南十鼓及日本 eSIM 的官方完整網址、CID 23850、已指定的 UD 標籤、`sponsored noopener noreferrer` 及按鈕下方短版揭露。eSIM 切到美元隱藏、切回日圓恢復，礁溪結果無十鼓版位。首頁、國旅工具、隱私、robots、sitemap 與 404 頁也已複查。未下單，佣金歸因待驗，新增支出 NT$0。

## 下一步（依序）

1. 重查 Search Console 的 sitemap 擷取狀態；業主補 iOS／Android 實機驗收。
2. 第二台 Windows 筆電已通過開發環境驗收。手機 GitHub 讀取與受限營運 Drive 資料夾仍待確認。
3. 依 TASKS 追蹤正式 KKday 報表，補公開預覽環境回歸，另行處理 GA4、Blogger 與 Takeout。

## 權限界線
可在開發分支開發、測試、提交。不得修改 main、刪除備份、切換 DNS/正式網域、停用 Vercel、公開正式商業版本、購買或升級服務，除非業主明確批准。不得提交密鑰。若與 ChatGPT 交替工作，每次先拉取最新分支並更新本文件。
