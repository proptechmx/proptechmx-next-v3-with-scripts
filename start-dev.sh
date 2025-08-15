#!/usr/bin/env bash
set -e
echo "=== PROPTECHMX: Inicio de entorno de desarrollo ==="

if ! command -v node >/dev/null 2>&1; then
  echo "[ERROR] Node.js no está instalado. Instala Node LTS desde https://nodejs.org/"
  exit 1
fi

if [ ! -d "node_modules" ]; then
  echo "Instalando dependencias..."
  npm install
fi

echo "Iniciando servidor de desarrollo en http://localhost:3000"
npm run dev
