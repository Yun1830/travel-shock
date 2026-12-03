# Windows 筆電接手 Travel Shock

## 一次性安裝

在允許安裝私人開發工具的 Windows 帳戶開啟 PowerShell。安裝 Git for Windows、Node.js **24 LTS** 與 GitHub CLI。用 `winget search --id OpenJS.NodeJS.LTS -e` 查安裝來源版本；若目前 LTS 套件不在 24.x，改用官方下載頁的 24.x Windows 安裝程式，以符合既有驗收環境。

```powershell
winget install --id Git.Git -e --source winget
winget install --id OpenJS.NodeJS.LTS -e --source winget
winget install --id GitHub.cli -e --source winget
```

重開 PowerShell 後確認版本。使用 `npm.cmd` 以免 PowerShell 對同名 npm.ps1 的執行原則造成問題。

```powershell
git --version
node --version
npm.cmd --version
gh --version
gh auth login --hostname github.com --git-protocol https --web
gh auth setup-git --hostname github.com
gh auth status --hostname github.com
gh repo view Yun1830/travel-shock --json nameWithOwner,viewerPermission
```

在 GitHub 瀏覽器完成登入及雙因素驗證；確認登入帳戶有開發分支寫入權。使用系統憑證儲存，勿啟用明文儲存或貼上 Token。若里辦設備不能安裝，使用已核准的環境，不變更公務設備的安全設定。[Git for Windows](https://git-scm.com/install/windows) · [Node.js 24 LTS](https://nodejs.org/en/download) · [GitHub CLI 驗證](https://cli.github.com/manual/gh_auth_login)

## 下載與驗證

在個人帳戶的本機目錄 clone，避免使用 Google Drive／OneDrive 同步資料夾。若目標目錄已存在，進到原 repo 使用下節同步，或另選新目錄。

```powershell
$projects = Join-Path $env:USERPROFILE 'Projects'
New-Item -ItemType Directory -Force -Path $projects | Out-Null
Set-Location $projects
git clone --branch preview/3y-travel-tools https://github.com/Yun1830/travel-shock.git
Set-Location travel-shock
git status --short --branch
git branch --show-current
Get-Content -Encoding UTF8 AGENTS.md,PROJECT_STATUS.md,TASKS.md,DECISIONS.md
npm.cmd ci
npm.cmd run lint
npm.cmd run build
node scripts/verify-seo.mjs preview
npm.cmd run dev
```

依終端顯示的本機網址開啟網站，通常為 `http://localhost:3000`。若 Git 要求設定提交身分，在該 repo 用 `git config --local user.name` 和 `git config --local user.email` 設定公開署名與 GitHub 帳戶設定中的 noreply 信箱。正式候選的建置及查核請依 [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md)。

## Codex

可用官方 Windows 桌面程式登入 ChatGPT，再開啟上一步 clone 的本機專案位置。若用 CLI，執行 `npm.cmd install -g @openai/codex`；於 repo 根目錄執行 `codex --version` 後執行 `codex`，首次使用選擇使用 ChatGPT 登入。將「先讀 AGENTS.md 與 PROJECT_STATUS.md，依 TASKS.md 接手」作為開場。若工作階段沒有連線或寫入能力，改用已授權的 GitHub 工作環境。手機以 GitHub 分支與交接文件為準。[Codex CLI 官方說明](https://developers.openai.com/codex/cli)

## 日常同步與換機

確認正在 `preview/3y-travel-tools`，且沒有別台裝置仍在編輯同一任務。每次開始前逐行執行，遇到錯誤先停。

```powershell
git status --short --branch
git branch --show-current
git remote -v
git fetch origin
git log --oneline --left-right HEAD...origin/preview/3y-travel-tools
# 工作樹乾淨且在指定分支才執行下一行
git merge --ff-only origin/preview/3y-travel-tools
Get-Content -Encoding UTF8 AGENTS.md,PROJECT_STATUS.md,TASKS.md,DECISIONS.md
```

若有未提交變更，先查明並保留，等原裝置提交推送；本機亦可用新分支保存經審核的合法改動，或在另一個目錄重新 clone 遠端。若已分岔，保留兩邊提交，在獨立整合分支解衝突和測試，再以 PR 指向預覽分支。無法立即化解就記錄衝突，不強推、不硬重置，不自動清理檔案。

離開裝置前更新交接與待辦、檢查 diff，逐檔暫存已審核的改動。下例只提交兩份交接文件；程式變更也按路徑另行明確暫存。

```powershell
git diff --check
git add -- PROJECT_STATUS.md TASKS.md
git diff --cached --check
git diff --cached
git commit -m "Update Travel Shock handoff"
git push origin HEAD:refs/heads/preview/3y-travel-tools
git status --short --branch
git rev-parse HEAD
git ls-remote origin refs/heads/preview/3y-travel-tools
```

確認遠端 SHA 與本機一致才視為交接完成。一般預覽分支推送可能觸發 Cloudflare 測試建置，其用途見 AGENTS。遇到 non-fast-forward，重新 fetch 並走衝突流程。需兩台同時動工時，各自使用任務分支，在 GitHub 用 PR 順序整合；手機只從已提交的進度接手。
