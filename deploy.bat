@echo off
cd /d "%~dp0"

echo ============================================
echo   Tutor Notebook - Deploy to GitHub Pages
echo ============================================
echo.

git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Git not found. Install from https://git-scm.com/downloads
    pause
    exit /b
)

echo [1/5] Init git repo...
if not exist .git git init

echo [2/5] Add files...
git add .

echo [3/5] Commit...
git commit -m "deploy"

echo.
echo [4/5] Remote setup
echo.
echo GitHub username (not email):
set /p U=

echo Repo name (default: tutor-notebook):
set /p R=
if "%R%"=="" set R=tutor-notebook

git branch -M main
git remote add origin https://github.com/%U%/%R%.git 2>nul
git remote set-url origin https://github.com/%U%/%R%.git

echo.
echo Press Enter to push to GitHub (first time needs login)
pause

git push -u origin main

if %errorlevel% neq 0 (
    echo [ERROR] Push failed. Check repo name and network.
    pause
    exit /b
)

echo [5/5] Build + deploy to Pages...
call npm run build
call npx.cmd gh-pages -d dist

echo.
echo ============================================
echo   DONE!
echo   Site: https://%U%.github.io/%R%/
echo   May take 1-2 minutes to appear.
echo ============================================
pause
