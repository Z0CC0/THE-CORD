@echo off
echo [THE CORD] restarting Discord...
taskkill /IM Discord.exe /F >nul 2>&1
timeout /t 2 /nobreak >nul
start "" "%LOCALAPPDATA%\Discord\Update.exe" --processStart Discord.exe
