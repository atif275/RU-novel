#!/usr/bin/env bash
set -euo pipefail

IMAGE_NAME="ru-novel-chatbot-backend:local"
CONTAINER_NAME="ru-novel-chatbot-backend"

echo "[run] Starting container: ${CONTAINER_NAME}"
docker run --rm \
  --name "${CONTAINER_NAME}" \
  --env-file .env \
  -p 8000:8000 \
  -v "$(pwd)/chroma_data:/app/chroma_data" \
  "${IMAGE_NAME}"
