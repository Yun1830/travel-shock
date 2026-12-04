# 3Y Digital Studio 營運與資料存放

## 近期方向

3Y Digital Studio 為母品牌，Travel Shock 由 Johnny.Y 營運，對外使用 `3ydigitalstudio@gmail.com`。免費工具首發提供國旅預算、海外刷卡比較與東京地鐵券回本試算。每月新增營運預算 NT$1,000，長期收入目標每月 NT$30,000；這是規劃目標，所有付費仍需另行批准。

首發以工具可用、搜尋頁面與導覽穩定為主。正式上線後優先看 Search Console 的曝光、搜尋點擊與索引狀況，再依核准範圍評估 GA4。業主已確認 KKpartners CID 23850 與四項平台資料。待官方專屬連結及報表驗收後，再區分追蹤點擊、有效訂單與實際佣金。Blogger 維持舊版，內容計畫見 [BLOGGER_PLAN.md](BLOGGER_PLAN.md)；里長紀錄與私人導購分離。

## 跨裝置的資料位置

| 資料 | 主要來源 |
| --- | --- |
| 程式碼、非機密待辦、決策、驗收與網站切換手冊 | GitHub `preview/3y-travel-tools` |
| 營運素材原檔、Blogger 原始佈景與 Takeout、私人營運文件 | `3ydigitalstudio@gmail.com` 的受限 Google Drive |
| 密碼、API Token、復原碼、私鑰 | 裝置或平台的安全憑證儲存區 |
| 里辦公務及任何不屬於私人品牌的個人資料 | 依公務機關核准的系統與程序保存 |

### Drive 目錄規劃

- `3Y Digital Studio / Travel Shock / Brand Assets` 保存素材原稿。
- `3Y Digital Studio / Travel Shock / Blogger Backups` 保存原始佈景與日後取得的 Takeout。檔名採 `YYYY-MM-DD-blogger-類型`，原始檔保持唯讀用途。驗證 XML／ZIP 可讀與 SHA-256，將摘要留在受限 Drive。
- `3Y Digital Studio / Travel Shock / Private Operations` 保存營運驗證紀錄、私人文件及待審素材。

建立時將共用設為「限制」，只加入核准的人員，啟用帳戶兩步驟驗證。私人備份保留一份獨立副本。從手機登入同一營運帳戶即可查閱；里辦筆電須符合裝置使用規範，只存取私人專案所需項目。Drive 不同步 Git 工作目錄、`.git` 或本機憑證。上述為規劃，尚未建目錄或搬移備份。
