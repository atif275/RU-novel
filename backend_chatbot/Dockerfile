FROM python:3.11-slim

WORKDIR /app

# Install dependencies for container runtime.
# Note: we intentionally use docker-requirements.txt instead of requirements.txt.
COPY docker-requirements.txt /app/docker-requirements.txt
RUN pip install --no-cache-dir -r /app/docker-requirements.txt

# Copy backend source.
COPY app /app/app
COPY config /app/config

# Persistent vector data location.
RUN mkdir -p /app/chroma_data

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
