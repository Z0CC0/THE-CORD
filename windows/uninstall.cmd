@echo off
cd /d "%~dp0.."
tasklist /FI "IMAGENAME eq Discord.exe" /NH | find /I "Discord.exe" >nul
if not errorlevel 1 (
    echo [THE CORD] Discord is running. Close it completely, then try again.
    pause
    exit /b 1
)
echo [THE CORD] removing from Discord...
call node scripts/runInstaller.mjs -- --uninstall --branch stable
echo [THE CORD] done. Discord is back to normal at the next start.
pause
