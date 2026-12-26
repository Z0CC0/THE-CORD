@echo off
cd /d "%~dp0.."
echo [THE CORD] pulling the latest commits...
git pull --ff-only
if errorlevel 1 (
    echo [THE CORD] git pull failed: remote not reachable, or local changes not committed.
    pause
    exit /b 1
)
echo [THE CORD] building...
call pnpm install --frozen-lockfile
call pnpm build
if errorlevel 1 (
    echo [THE CORD] build FAILED.
    pause
    exit /b 1
)
echo [THE CORD] done. Restart Discord.
pause
