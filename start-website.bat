@echo off
title Shri Avadhoot Ayurved Clinic - Fast Preview Server
set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
cd /d "%~dp0"
if not exist ".next\BUILD_ID" (
    echo Building optimized production bundle for fast navigation...
    call npm.cmd run build
)
echo Starting fast production server...
echo Open on PC:     http://localhost:3000
echo Open on Mobile: http://10.61.180.249:3000 (same Wi-Fi)
start "" http://localhost:3000
npm.cmd run start
pause
