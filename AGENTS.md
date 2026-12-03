# Travel Shock 協作規則

GitHub 的 `Yun1830/travel-shock` 是程式碼與非機密交接的唯一主要來源。日常工作整合至 `preview/3y-travel-tools`。

## 開始前

1. 執行 `git status --short --branch`、`git branch --show-current` 與 `git remote -v`，確認目錄、分支及 origin。若有未提交工作，先查清其來源並保留。可另建乾淨工作目錄或分支續作。
2. 執行 `git fetch origin`。預覽分支工作樹乾淨後，執行 `git merge --ff-only origin/preview/3y-travel-tools`，核對本機和遠端差異。有分岔時按 [SETUP.md](SETUP.md) 的流程整合，禁止強制推送、`git reset --hard`、`git clean` 或覆蓋未提交成果。若只能用 GitHub 連線工具，先讀遠端最新提交與文件，再用當前分支尖端作為父提交。
3. 讀取 [PROJECT_STATUS.md](PROJECT_STATUS.md)、[TASKS.md](TASKS.md) 與 [DECISIONS.md](DECISIONS.md)。碰到營運、上線、Blogger 或環境作業時，讀相應的 [BUSINESS_PLAN.md](BUSINESS_PLAN.md)、[RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md)、[BLOGGER_PLAN.md](BLOGGER_PLAN.md) 或 [SETUP.md](SETUP.md)。

## 完成後

- 更新 PROJECT_STATUS 與 TASKS，記錄完成項目、所跑測試／結果、未驗範圍、阻礙與可接手的下一步。需要延續的決策留在 DECISIONS。
- 執行與變更相關的查核，檢視 `git diff --check` 和暫存差異，明確暫存非機密檔案。提交並以一般 fast-forward 推送至開發分支，核對遠端提交。若推送受阻，保留本機工作並明確記錄未同步狀態；換機前先處理。
- 同一時間只用一個裝置編輯同一項工作。需要並行時使用獨立分支和 PR 指向預覽分支，由業主或指定操作者依序整合。手機可讀取 GitHub、核准工作及填寫不含機密的待辦。

## 保護範圍

禁止把密碼、API Token、憑證、個人資料、里辦公務資料或私人備份寫入 Git 歷史、Issue、PR 或對話。GitHub 只記非機密摘要。營運素材依 BUSINESS_PLAN 保存於受限 Drive；密鑰使用裝置憑證儲存區或平台的 Secret 管理，里辦資料留在核准公務環境。預覽分支會觸發 Cloudflare 測試建置，維持 noindex。不得修改 main、切換正式網域、停用 Vercel、刪除備份或新增付費服務，除非業主另行明確核准。
