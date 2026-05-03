# RU Novel Chatbot Backend (FastAPI + LlamaIndex)

This backend provides a simple, modular RAG chatbot for your English novel website.

## What this backend does

1. Reads novels from MongoDB (`test.bookthreads` by default).
2. Chunks text and creates embeddings using Hugging Face router API.
3. Stores vectors in local ChromaDB.
4. Retrieves relevant chunks for each question.
5. Uses Groq API to generate final answers.
6. Optionally ingests PDFs from a local knowledge-base folder.

## Project structure (baby-step friendly)

- `app/main.py`: starts FastAPI app and mounts routes.
- `app/api/routes/ingest.py`: endpoint to build/rebuild index.
- `app/api/routes/chat.py`: endpoint to ask questions.
- `app/core/config.py`: loads `config/config.yaml` and env overrides.
- `app/pipeline/mongo_loader.py`: reads novel records from MongoDB.
- `app/pipeline/chunker.py`: converts records to documents and chunks text.
- `app/pipeline/index_builder.py`: writes embeddings to ChromaDB.
- `app/pipeline/query_engine.py`: retrieves context and builds final answer.
- `app/services/llm.py`: sends prompts to Groq API.
- `config/config.yaml`: central config for app, Mongo, Chroma, LLM, and RAG.

## RU Novel Mongo mapping (important)

- Default DB/collection is now:
  - `mongo.db_name = test`
  - `mongo.collection_name = bookthreads`
- Novel text is read mainly from `chapters[].content`.
- Optional moderation content can be indexed too:
  - set `mongo.include_approved_submissions = true`
  - only `submissions` with `status = "Approved"` are added

## 1) Local setup

### Step A: Create Python environment

```bash
cd /home/yazdan/usama_bot/backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### Step B: Create `.env`

```bash
cp .env.example .env
```

Then edit `.env` and set:
- `GROQ_API_KEY`
- `MONGO_URI` (if different from default)
- `HF_API_TOKEN` (for embedding inference)
- Optional Mongo overrides:
  - `MONGO_DB_NAME`
  - `MONGO_COLLECTION_NAME`
  - `MONGO_SUBMISSIONS_COLLECTION`
  - `INCLUDE_APPROVED_SUBMISSIONS=true|false`
- Optional PDF KB controls:
  - `KB_ENABLED=true|false`
  - `KB_PDF_DIRECTORY=backend/knowledge_base`
  - `KB_AUTO_EMBED_ON_STARTUP=true|false`
  - `KB_STATE_FILE=backend/chroma_data/pdf_ingest_state.json`

Compatibility note:
- You can also use `MONGODB_URI` instead of `MONGO_URI`.
- You can also use `PORT` instead of `APP_PORT`.

Embedding note:
- This project uses HF router endpoint for embeddings (no local torch model needed).
- Default embedding model: `BAAI/bge-small-en-v1.5`.

PDF knowledge-base note:
- Put PDFs inside `backend/knowledge_base/`.
- The project stores PDF ingest state in `backend/chroma_data/pdf_ingest_state.json`.
- Only new/changed PDFs are re-embedded; unchanged files are skipped.
- Set `KB_AUTO_EMBED_ON_STARTUP=true` to auto-sync PDFs on app startup.
- Keep `KB_AUTO_EMBED_ON_STARTUP=false` to use existing vectors only.

### Step C: Start the API

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### Step D: Build index first

```bash
curl -X POST http://localhost:8000/api/ingest
```

Ingest options:
- Default behavior (`/api/ingest`) rebuilds Mongo index and syncs PDFs.
- Use `/api/ingest?include_pdfs=false` to skip PDF sync for that run.

### Step E: Ask a question

```bash
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Recommend mystery novels with a strong female lead."}'
```

## 2) Docker setup

### Step A: Build image

```bash
cd /home/yazdan/usama_bot/backend
chmod +x b.sh r.sh
./b.sh
```

### Step B: Run container

```bash
cp .env.example .env
# edit .env with your token values
./r.sh
```

### Step C: Ingest and query

Use the same curl commands shown in local setup.

## Notes

- `requirements.txt` is for local development.
- Docker uses `docker-requirements.txt` by design.
- Chroma data is persisted in `backend/chroma_data`.
