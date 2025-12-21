@echo off
setlocal

echo Starting Zero-Ops Onboarding...

:: 1. Environment Guard
for /f "tokens=1 delims=." %%v in ('node -v') do set NODE_VERSION_FULL=%%v
set NODE_VERSION=%NODE_VERSION_FULL:v=%

if %NODE_VERSION% LSS 22 (
    echo Error: Node.js 22+ is required.
    echo Please download the latest version from: https://nodejs.org/
    exit /b 1
)

echo Node.js version check passed.

:: 2. State Management
:: Create /data directory
if not exist "data" mkdir data
echo Created /data directory

:: Auto-generate .env
if not exist ".env" (
    echo DATABASE_URL=file:./data/finance.db> .env
    echo Generated .env file
)

:: 3. Auto-Launch & Database Sync
echo Installing dependencies...

where pnpm >nul 2>nul
if %errorlevel% equ 0 (
    set PKG_MANAGER=pnpm
    call pnpm install
) else (
    set PKG_MANAGER=npm
    call npm install
)

echo Dependencies installed.

echo Rebuilding better-sqlite3...
call npm rebuild better-sqlite3
echo better-sqlite3 rebuilt.

echo Syncing database...
call npx drizzle-kit push
echo Database synced.

echo All set! Starting development server...

if "%PKG_MANAGER%"=="pnpm" (
    call pnpm dev
) else (
    call npm run dev
)
