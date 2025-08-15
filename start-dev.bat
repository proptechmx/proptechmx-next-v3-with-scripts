@echo off
SETLOCAL ENABLEDELAYEDEXPANSION

echo === PROPTECHMX: Inicio de entorno de desarrollo ===
where node >nul 2>nul
IF %ERRORLEVEL% NEQ 0 (
  echo [ERROR] Node.js no esta instalado o no esta en el PATH.
  echo Descarga Node LTS desde https://nodejs.org/ y vuelve a ejecutar este archivo.
  pause
  exit /b 1
)

REM Instalar dependencias solo si falta node_modules
IF NOT EXIST node_modules (
  echo Instalando dependencias (esto puede tardar unos minutos)...
  npm install
  IF %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Fallo al instalar dependencias. Revisa el mensaje arriba.
    pause
    exit /b 1
  )
)

echo Iniciando servidor de desarrollo en http://localhost:3000
npm run dev
pause
