@echo off
cd /d "%~dp0"
echo 家教笔记 - 启动开发服务器...
echo 浏览器打开后请访问: http://localhost:5173
echo 按 Ctrl+C 停止服务器
echo.
call npx.cmd vite --host 0.0.0.0 --port 5173
pause
