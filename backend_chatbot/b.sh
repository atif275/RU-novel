#!/usr/bin/env bash
set -euo pipefail

IMAGE_NAME="ru-novel-chatbot-backend:local"

echo "[build] Building image: ${IMAGE_NAME}"
docker build -t "${IMAGE_NAME}" .
echo "[build] Done."
