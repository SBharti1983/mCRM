@echo off
title Zenexa Luxury CRM Dev Server
echo ===================================================
echo   Starting Zenexa Luxury Real Estate CRM Server...
echo ===================================================
echo.
cd /d "c:\Users\sikan\OneDrive\Desktop\mCRM"

echo [1/2] Installing dependencies...
call npm install

echo.
echo [2/2] Launching Zenexa Dev Server...
echo.
call npm run dev

pause
