@echo off
cd /d "%~dp0"
echo ==============================================
echo   JAANA - THE LANGUAGE OF LOVE
echo ==============================================
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install Node.js LTS from https://nodejs.org/ then run this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing project packages. This happens only once...
  call npm install
  if errorlevel 1 (echo Install failed. Check your internet connection and try again.& pause & exit /b 1)
)
echo Starting Jaana's flower...
start "Jaana Flower" http://localhost:5173
call npm run dev -- --host 127.0.0.1
pause
