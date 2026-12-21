@echo off
cd /d "%~dp0"
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8765 ^| findstr LISTENING') do (
  start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" "http://localhost:8765/index.html"
  exit /b
)
start "" /min python -m http.server 8765
timeout /t 1 /nobreak >nul
start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" "http://localhost:8765/index.html"
