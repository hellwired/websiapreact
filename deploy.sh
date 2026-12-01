#!/bin/bash
set -Eeuo pipefail

# Este script compila la versión de producción de React y la publica en Apache.

echo "================================================="
echo "   Iniciando Despliegue de websiapreact         "
echo "================================================="

# Directorios
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APACHE_DIR="/var/www/html/React/websiapreact"

cd "$PROJECT_DIR"

echo "1. Deteniendo servidor local en segundo plano (puerto 5173)..."
if command -v lsof >/dev/null 2>&1; then
    mapfile -t DEV_SERVER_PIDS < <(lsof -t -iTCP:5173 -sTCP:LISTEN 2>/dev/null || true)
    if (( ${#DEV_SERVER_PIDS[@]} > 0 )); then
        kill -- "${DEV_SERVER_PIDS[@]}"
    fi
fi

echo "2. Compilando aplicación para producción (Apache)..."
# Compilamos el proyecto usando Vite
npm run build

echo "3. Copiando archivos a Apache (/var/www/html/React/websiapreact)..."
mkdir -p "$APACHE_DIR"
if [[ "$APACHE_DIR" != "/var/www/html/React/websiapreact" ]]; then
    echo "ERROR: destino de despliegue inesperado" >&2
    exit 1
fi
find "$APACHE_DIR" -mindepth 1 -maxdepth 1 -exec rm -rf -- {} +
cp -a dist/. "$APACHE_DIR/"
if command -v restorecon >/dev/null 2>&1; then
    restorecon -R "$APACHE_DIR/"
fi

if [[ "${START_LOCAL_DEV_SERVER:-0}" == "1" ]]; then
    echo "4. Iniciando servidor de desarrollo solo en localhost..."
    CI=true nohup npm run dev -- --host 127.0.0.1 --strictPort > nohup.out 2>&1 &
else
    echo "4. Servidor de desarrollo omitido (usa START_LOCAL_DEV_SERVER=1 para iniciarlo)."
fi

echo "================================================="
echo "   Despliegue finalizado exitosamente!          "
echo "   Apache: /React/websiapreact/                  "
echo "================================================="
