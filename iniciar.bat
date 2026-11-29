@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ============================================
echo   Corporacion Astrubal - servidor local
echo ============================================
echo.

if not exist "node_modules" (
  echo Instalando dependencias por primera vez...
  call npm install
  echo.
)

echo Iniciando en http://localhost:5175
echo Para detener el servidor: Ctrl + C
echo.

start "" cmd /c "timeout /t 4 >nul & start http://localhost:5175"
call npm run dev -- --port 5175

pause
