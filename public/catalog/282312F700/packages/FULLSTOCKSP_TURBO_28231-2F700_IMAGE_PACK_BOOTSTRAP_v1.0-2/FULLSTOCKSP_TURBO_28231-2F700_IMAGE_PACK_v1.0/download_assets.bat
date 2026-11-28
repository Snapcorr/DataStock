@echo off
setlocal
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0download_assets.ps1"
echo.
echo If the script succeeded, the final photo ZIP is in this folder.
pause
