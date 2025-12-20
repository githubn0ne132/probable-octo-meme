@echo off
TITLE Finance Dashboard Launcher
CLS

ECHO ==========================================================
ECHO          Finance Dashboard Setup and Launcher
ECHO ==========================================================
ECHO.

:: Check for Node.js
ECHO [*] Checking for Node.js...
node -v >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    ECHO [!] Node.js is not found.
    ECHO [*] Attempting to install Node.js (LTS) via winget...
    winget install OpenJS.NodeJS.LTS
    IF %ERRORLEVEL% NEQ 0 (
        ECHO [!] Failed to install Node.js automatically.
        ECHO [!] Please install Node.js manually from https://nodejs.org/
        PAUSE
        EXIT /B 1
    )
    ECHO [+] Node.js installed successfully.
    ECHO [*] You may need to restart this script or your computer for changes to take effect.
    PAUSE
    EXIT /B 0
) ELSE (
    ECHO [+] Node.js is already installed.
)

:: Install Dependencies
ECHO.
ECHO [*] Installing/Updating dependencies...
call npm install
IF %ERRORLEVEL% NEQ 0 (
    ECHO [!] Failed to install dependencies.
    PAUSE
    EXIT /B 1
)
ECHO [+] Dependencies installed.

:: Start Application
ECHO.
ECHO [*] Starting the application...
ECHO [*] The browser will open shortly at http://localhost:3000
ECHO.

:: Open browser in background (wait a few seconds for server to start)
:: using start "" to avoid blocking
start "" "http://localhost:3000"

:: Start the dev server
call npm run dev

PAUSE
