@echo off
setlocal

cd /d "%~dp0"

if not exist "package.json" (
  echo [Error] package.json not found in current folder:
  echo %cd%
  echo Please place this file in the project root folder.
  pause
  exit /b 1
)

echo Starting Next.js dev server in:
echo %cd%
echo.

npm run dev

if errorlevel 1 (
  echo.
  echo [Tip] If port 3000 is in use, try:
  echo npm run dev -- -p 3001
  pause
)
