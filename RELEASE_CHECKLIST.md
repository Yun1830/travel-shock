# Travel Shock 正式上線檢查清單

狀態：第六階段免費工具已於 2026-12-04 上線。驗收證據與實機、導購及 Search Console 待辦見 PROJECT_STATUS。

## 第六階段操作紀錄（2026-12-04）

- 已確認營運信箱可收件，政策於正式新版上線日生效，客服信件原則上結案後保留 180 天。第五階段的待確認欄位為歷史記錄。
- 正式上傳用 `wrangler.production.jsonc`，目標 `travel-shock-production`，資產來源 `out-production/`，停用 workers.dev 與版本預覽網址。先建置及驗證，再使用此設定部署。首次上傳與正式網域綁定分開執行。Cloudflare 回報 CNAME 衝突後，已確認原紀錄並保存回復快照，只移除該筆舊 www CNAME，接著綁定正式 Worker。現行設定已記錄自訂網域。apex DNS 保留，Vercel 仍以 HTTP 307 導向 www。
- Search Console 先確認營運帳戶是否已有 `travel-shock.win` Domain property。若需驗證，在該帳戶開啟資源取得 Google 指定 TXT，以根網域為名稱寫入 DNS 並執行 Verify。待新版穩定後提交 `https://www.travel-shock.win/sitemap.xml`。

### 第六階段 KKday 版位

2026-12-04 業主核准正式啟用以下三個版位。正式建置加入 `TRAVEL_SHOCK_KKDAY=1`；發布到既有正式 Worker，版本 `4ef09578`，可回復 `9604136d`。完整正式驗收見 PROJECT_STATUS。

| 工具與版位 | 官方商品 | CID 與追蹤 |
| --- | --- | --- |
| 東京地鐵券計算器，試算下方 | [東京地鐵 24／48／72 小時券（5989）](https://www.kkday.com/zh-tw/product/5989-24-48-72-hr-tokyo-subway-ticket-japan) | 先前官方產生的 CID 23850 網址已在本機預覽驗證。現有網址無 UD 標籤。後續可用 `TokyoSubway`／`Purchase` |
| 國旅比較結果，台南目的地試算下方 | [台南十鼓文創園區門票（21264）](https://www.kkday.com/zh-tw/product/21264?cid=23850&ud1=TripBudget&ud2=Domestic) | KKpartners 官方產生。CID 23850，`TripBudget`／`Domestic`。預覽建置預設值 `NEXT_PUBLIC_KKDAY_TAINAN_LINK` |
| 海外刷卡比較器，JPY 試算下方 | [日本 eSIM（574620）](https://www.kkday.com/zh-tw/product/574620?cid=23850&ud1=Exchange&ud2=JapanEsim) | KKpartners 官方產生。CID 23850，`Exchange`／`JapanEsim`。預覽建置預設值 `NEXT_PUBLIC_KKDAY_JAPAN_ESIM_LINK` |

- CID 及四種平台由業主確認。表內商品頁為查核來源。從 KKpartners 專屬連結工具取得完整網址後才填入建置，不自行拼接追蹤參數。測試核對商品、CID、可見揭露、`sponsored noopener noreferrer` 及無行程資料；實際報表維度仍待驗。正式首發不掛導購連結。

## 第五階段：免費工具首發與切換手順（2026-12-04）

- 免費工具正式候選已驗證。以 `TRAVEL_SHOCK_SEO=production` 建置，驗證 `out-production/` 的 canonical、robots、sitemap、404、營運信箱及無 KKday 分潤導購／GA。以未設定變數的預覽建置驗證 `out/` 的 noindex。首發不依賴 Blogger 改版、KKday 資格或 GA4。
- 正式網域目前可開啟舊版計算機。上線前由有權限的操作者在 Cloudflare 以唯讀方式記錄 `www` 與 apex 的 DNS 類型、值、代理狀態及 TTL，並保存舊服務目標、憑證、路由、版本與復原操作人。不要把機密值提交 GitHub。確認隱私政策生效日、保留／刪除安排及 `3ydigitalstudio@gmail.com` 可收信並有人受理，取得業主切換核准。
- 核准後才準備與預覽 Worker 分開的正式 Worker，部署已核對 SHA 的 `out-production/`，不把正式可索引產物掛在公開測試主機。用現有權限或由業主登入 Cloudflare。正式切換時，只將 `www.travel-shock.win` 綁到正式 Worker，先核對既有 CNAME 衝突、Cloudflare 接管的 DNS 記錄及 HTTPS 憑證；沒有核准的 apex 變更不列入。保留 Vercel 與原始備份。[Cloudflare Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
- 切換後立即從外部驗證 HTTPS、首頁、三個工具、隱私、帶參數的 /result、404、資產、canonical、robots、sitemap，以及預覽 noindex。桌面與手機實際開啟並確認聯絡信箱、試算與導覽。遇到 TLS／路由異常、關鍵頁失效、索引規則方向錯誤或分潤意外出現，即停止上線。若只是程式更新，正式 Worker 回復至先前版本；首次換服務則解除新綁定並依快照還原舊 DNS 記錄及代理狀態，查驗 HTTPS 與舊計算機恢復，再記錄事件。不提交 sitemap 直到新站穩定。[Cloudflare Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)

### Search Console 與 GA4

1. 業主以營運 Google 帳戶確認是否已有 `travel-shock.win` Domain property；若沒有，新增資源。帳戶驗證與新增 Google 指定 DNS TXT 由業主操作或另行授權。正式切換且 HTTPS、robots、canonical、sitemap 驗收通過後，提交 `https://www.travel-shock.win/sitemap.xml`，以網址檢查核對首頁及三個工具。Search Console 可單獨進行，不需 GA4。[Search Console 驗證](https://support.google.com/webmasters/answer/9008080)
2. GA4 先盤點既有屬性。獲核准後由營運帳戶準備獨立 Travel Shock 網頁串流，只認正式 HTTPS 主機。啟用前核准分析用途、資料保留期、資料分享、同意選擇及隱私政策更新。
3. 先關閉自動頁面瀏覽及可能送出完整 URL 的加強型評估。不要量測帶行程與預算的結果 URL，也不要把完整 referrer、電子郵件或使用者輸入送出。若日後啟用少量事件，只送核准的頁面路徑或工具代碼；另配置 Data Redaction 作防護並以 DebugView 和網路請求核查。待業主明確批准才部署標籤。[GA4 Data Redaction](https://support.google.com/analytics/answer/13544947)

### 要由業主操作或核准

- 必要：確認公開隱私政策的生效與保留／刪除安排、驗證營運信箱收件，核准 Cloudflare 切換範圍和時段。需 Cloudflare 帳戶身分、DNS／Workers 權限或委派；有驗證提示由業主完成。
- 可在首發後辦理：授權 Google Search Console 的 TXT 驗證與 Sitemap 提交；另核准 GA4 隱私及同意流程後再啟用。
- 可在首發後辦理：取得 KKpartners 對 `www.travel-shock.win` 的書面／後台資格確認並驗證 UD1／UD2。CID 23850 的 Approved 記錄目前顯示 Instagram／Threads，無法證明網站投放。正式建置停用分潤區塊，不影響免費工具；未通知 KKday 或啟用新追蹤。
- Blogger 保留原版，兩篇公開文章永久連結仍在，改版和 Google Takeout 都不列入免費工具切換條件。任何付費需另行核准。

### 第六階段外部驗收結果

- [x] 2026-12-04 正式 Worker 版本 `9604136d-bfae-4d45-aa62-ccc6bff03ca9` 已綁定 `www.travel-shock.win`。核對正式 HTTPS、索引設定、五條 canonical 與 sitemap、結果頁 noindex、404、資產、隱私與預覽 noindex。
- [x] 正式頁及公開預覽的 Chrome 390／1440 CSS px 驗收通過。正式免費首發未啟用導購或 GA4。
- [ ] iOS Safari／Android Chrome 原生控制項及分享待實機查核。
- [ ] Google 帳戶內完成 Domain property 驗證及 sitemap 提交。

## 建置與搜尋驗收

- [ ] 保存預覽及正式服務目前的部署版本 ID、Git SHA、可還原的建置產物、DNS／Worker 路由與 TLS 設定。記錄核准人與預定時段。
- [ ] 安全預設為 `npm run build`，產物在 `out/`。預覽頁應含 `noindex, nofollow`，robots 允許爬蟲讀取 noindex，sitemap 不宣告任何網址。
- [ ] 正式產物先在本機建置與比對。PowerShell 執行 `$env:TRAVEL_SHOCK_SEO='production'` 後執行 `npm run build`，完成後清除該變數 `Remove-Item Env:TRAVEL_SHOCK_SEO`。正式候選產物在 `out-production/`。預覽 Worker 的資產路徑仍指定 `out/`。
- [ ] 在對應產物建置成功後，執行 `node scripts/verify-seo.mjs preview` 或 `node scripts/verify-seo.mjs production`。兩種模式請分開建置，避免同時共用 Next.js 中間檔。
- [ ] 核對首頁、三種工具及隱私頁皆為 HTTP 200、有唯一標題與摘要、包含自身正式 HTTPS canonical，且列於正式 sitemap。robots 指向正式 sitemap，HTML 和回應標頭均可被索引。
- [ ] 帶查詢參數的 `/result` 可直接開啟和重整，含 `noindex, follow` 且未進 sitemap。不存在的路徑回 404。驗證最終 URL 與 sitemap／canonical 的尾斜線規格一致，避免重複轉址。
- [ ] 確認正式部署目標與測試 Worker 分開，且索引設定只在正式候選建置中啟用。正式切換後檢查預覽仍回傳 noindex，再經業主核准提交 sitemap 與檢查索引。

## 待業主提供或核准的資料

以下欄位整理於交接文件，僅將核准公開的資料填入正式政策。

| 欄位 | 狀態 |
| --- | --- |
| 公開品牌與營運署名 | 3Y Digital Studio／Johnny.Y 已確認，品牌名稱不代表公司登記 |
| 隱私與一般聯絡 | 3ydigitalstudio@gmail.com 已上稿；人工收件與回覆驗收仍待確認 |
| 資料目的、類別與利用範圍 | 代管請求資料及使用者來信的處理目的與類別、利用地區、接收方及方式 |
| 保留與刪除 | 代管資料及來信資料的實際保留期間、刪除方式與適用例外 |
| 權利及選擇 | 隱私頁已說明可透過專用信箱提出相關請求；正式受理流程及選填資料說明待確認 |
| 正式政策生效日 | 業主核准的發布日期 |

- [ ] 審閱 [台灣個人資料保護法第 8 條](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021) 與實際營運流程，補齊正式政策後測試聯絡管道。
- [ ] 導購連結旁顯示分潤揭露、使用 `rel="sponsored noopener noreferrer"`，核對商品與官方連結，不承諾售價或分潤。

## KKday 追蹤啟用條件

目前沿用現有連結。以下僅定義固定標籤，等平台資格及報表能力確認後才啟用。

| 工具 | UD1 | UD2 |
| --- | --- | --- |
| 東京地鐵券計算器 | `TokyoSubway` | `Purchase` |
| 國旅比較結果 | `TripBudget` | `Domestic` 或 `Overseas` |

- [ ] 向 KKpartners 確認 CID `23850` 所列 Instagram／Threads 平台是否涵蓋正式網站。若要在測試網域驗證歸因，另外確認該網域資格。
- [ ] 從官方產生器取得各版位的完整網址，對照 CID、兩個標籤與落地頁。標籤只放工具及版位代碼，使用英數字，且不帶行程、預算或裝置資訊。
- [ ] 2026-12-03 後台點擊報表已查見 CID、期間與合計，未見 UD1／UD2 篩選。請 KKpartners 確認可用報表及匯出欄位；如果 Blogger 會放直接導購，另確認 Blogspot 網域資格。
- [ ] 使用核准的測試來源做少量測試點擊，記錄時間、時區及標籤；在報表等候其資料更新後，核對點擊、訂單及結帳報表能否以 CID、日期與標籤查詢或匯出。不建立測試訂單。實際佣金歸因待合格真實訂單驗證。
- [ ] 確認隱私揭露後才替換正式連結。若報表不能按標籤區分，保留原連結並先記錄缺口。回復追蹤時恢復原先官方連結。

## 手機驗收

- [ ] 在 iOS Safari 及 Android Chrome 分別驗證觸控、日期與時間選擇器、鍵盤、結果分享與目的地重新開啟、背頁、公式邊界及導購落地。
- [ ] 若只做到桌面或行動模擬，記錄瀏覽器、寬度、輸入模式與通過項目。原生分享面板、系統日期／時間鍵盤及 WebKit 真實行為保留待實機驗證。

## Blogger 改版

- [x] 已驗證 Contempo Light 原始主題 XML，備份檔留在 Git 儲存庫外。
- [ ] 日後補辦 Google Takeout 完整內容備份並驗證 ZIP。業主已同意暫緩，不列為本次 Blogger 套用條件。
- [ ] 依 [Blogger 改版與內容計畫](BLOGGER_PLAN.md) 提供預覽並取得業主核准。套用前記錄文章、草稿、留言與兩篇公開文章永久連結，保存小工具配置。
- [ ] 核准後只套用主題。套用後核對原有內容基線、手機及桌面、五類導覽、Travel Shock 預覽站連結與里長紀錄隔離。空分類只驗證路徑與空狀態。
- [ ] 若版面異常，用原始 Contempo Light XML 回復並重驗原有路由、公開文章與主要小工具。

## 回復方案

- 觸發條件包括關鍵路由失敗、正式頁誤帶 noindex、預覽頁可索引、錯誤導購網址或結算異常。遇到問題先停止當次切換和 sitemap 提交，記錄時間、受影響 URL 及版本。
- 若問題在新版程式，使用 Cloudflare Dashboard 的「Workers & Pages → 正式 Worker → Deployments」回復至上線前保存的部署版本，或以已驗證的上一份產物重新部署。先復查路由及新舊瀏覽器請求的資產相容性。初次切換若沒有正式 Worker 舊版本，按下一步恢復原服務路由。[Cloudflare 回復說明](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
- 若問題在網域路由或 DNS，正式核准的操作者按上線前紀錄恢復原路由、DNS 和既有服務目標。應用回復與 DNS 回復分開處理，完成後驗證 HTTPS、跳轉、路由、靜態資產與原站功能。
- 以外部連線驗證首頁、工具、結果參數、404、robots、sitemap 及預覽 noindex，再更新交接紀錄。預覽誤被收錄時先恢復可爬取的 noindex，再依情況使用 Search Console 重新檢查或移除。詳見 [Google noindex 說明](https://developers.google.com/search/docs/crawling-indexing/block-indexing)。
