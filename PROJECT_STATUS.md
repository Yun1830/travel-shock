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
- Cloudflare Worker: travel-shock-preview；業主已連接 GitHub 並將 Production branch 設為開發分支。業主回報部署 Ready，尚未獨立驗證網址及功能。
- Build: npm run build；Deploy: npx wrangler deploy；root: /
- Vercel Hobby 不作商業營運；保留備援。Cloudflare 免費方案為目標。

## 已完成
- 備份與獨立開發分支。
- app/tools/exchange/page.tsx 海外刷卡現金比較器（手動匯率、手續費、回饋及上限；非即時匯率）。
- app/result/page.tsx 新版 Klook 導購改 KKday，CID 23850；實際追蹤待驗證。
- next.config.ts 靜態 export；wrangler.jsonc 指向 out，設定 HTML 路由與 404。
- 測試版停用 GA、設定 noindex；正式版需另行恢復合適設定。
- 最近部署設定 commit 8245fb26d968869d4715cf5f0aaf37d8b8b1dcce。
- ChatGPT 未直接取得 Cloudflare 管理權限；不要要求使用者貼 token。

## 下一步（依序）
1. fetch 最新分支，檢查 git status，避免覆蓋未提交工作；檢查完整 repo、依賴安全更新與 lockfile。
2. npm ci、npm run build、npm run lint；記錄結果，修正錯誤。確認 out 包含首頁、result、tools/exchange 與 404。
3. 取得 Cloudflare workers.dev 測試網址（若缺請向業主索取），驗證首頁、結果頁 query string、直接開啟/重新整理路由、手機版、計算器邊界與分享。Ready 不等於驗收通過。
4. 修正國旅估算：晚數與天數、週末倍率、兒童及房間數、雙方餐飲交通等同口徑；價格可自訂，清楚標示估算而非即時報價。保留原有特色，不做誤導性比較。
5. 首頁加入工具入口；驗證 KKday 官方產生的連結及追蹤參數，測試期間避免真實導購交易，Klook 暫停。確認商業使用條款、隱私與聯盟揭露。
6. 提交測試分支並確認 Cloudflare 建置及功能測試；更新本文件，列出 commit、測試網址、結果、阻礙及下一步。正式發布前提出審核清單。

## 權限界線
可在開發分支開發、測試、提交。不得修改 main、刪除備份、切換 DNS/正式網域、停用 Vercel、公開正式商業版本、購買或升級服務，除非業主明確批准。不得提交密鑰。若與 ChatGPT 交替工作，每次先拉取最新分支並更新本文件。
