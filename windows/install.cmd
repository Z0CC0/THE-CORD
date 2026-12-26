@echo off
cd /d "%~dp0.."
tasklist /FI "IMAGENAME eq Discord.exe" /NH | find /I "Discord.exe" >nul
if not errorlevel 1 (
    echo [THE CORD] Discord is running. Close it completely, tray icon included, then try again.
    pause
    exit /b 1
)
echo [THE CORD] building...
call pnpm install --frozen-lockfile
call pnpm build
if errorlevel 1 (
    echo [THE CORD] build FAILED, nothing installed.
    pause
    exit /b 1
)
echo [THE CORD] installing into Discord...
call node scripts/runInstaller.mjs -- --install --branch stable
echo [THE CORD] done. Start Discord.
pause
