@echo off
set "PATH=C:\Users\nandi\AppData\Local\Programs\nodejs;%PATH%"
cd /d "%~dp0"
echo Starting Kisan Drishti - Multispectral Agriculture Web App on http://localhost:3000 ...
call npm.cmd run dev -- --host 0.0.0.0 --port 3000
pause
