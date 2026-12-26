@echo off
cd /d "%~dp0.."
echo [THE CORD] downloading the latest Vencord engine (upstream)...
git remote get-url upstream >nul 2>&1 || git remote add upstream https://github.com/Vendicated/Vencord.git
git fetch upstream main
if errorlevel 1 (
    echo [THE CORD] fetch failed.
    pause
    exit /b 1
)
rem This repository starts from one commit: tell git which Vencord commit the engine comes from.
git merge-base HEAD upstream/main >nul 2>&1
if errorlevel 1 for /f %%c in ('git rev-list --max-parents=0 HEAD') do git replace --graft %%c a846785482f96c50f1160a04217e1e90283d2ec1
echo [THE CORD] merging upstream/main into the engine...
git merge upstream/main --no-edit -m "Engine: merge upstream/main"
if errorlevel 1 (
    echo.
    echo [THE CORD] CONFLICTS. Resolve them, then: git add -A ^&^& git commit
    pause
    exit /b 1
)
echo [THE CORD] building...
call pnpm install --frozen-lockfile
call pnpm build
if errorlevel 1 (
    echo [THE CORD] build FAILED after the merge. See the errors above.
    pause
    exit /b 1
)
echo [THE CORD] done. Restart Discord.
pause
