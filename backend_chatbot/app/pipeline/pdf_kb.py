"""Incremental PDF knowledge-base ingestion into Chroma."""

from __future__ import annotations

import hashlib
import json
from pathlib import Path

from chromadb import PersistentClient
from llama_index.core import Document, StorageContext, VectorStoreIndex
from llama_index.core.node_parser import SentenceSplitter
from llama_index.vector_stores.chroma import ChromaVectorStore
from pypdf import PdfReader

from app.core.config import get_settings
from app.services.hf_embedding import HuggingFaceAPIEmbedding


def _sha256_file(file_path: Path) -> str:
    hasher = hashlib.sha256()
    with file_path.open("rb") as handle:
        while True:
            chunk = handle.read(1024 * 1024)
            if not chunk:
                break
            hasher.update(chunk)
    return hasher.hexdigest()


def _load_state(state_file: Path) -> dict:
    if not state_file.exists():
        return {"files": {}}
    with state_file.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def _save_state(state_file: Path, state: dict) -> None:
    state_file.parent.mkdir(parents=True, exist_ok=True)
    with state_file.open("w", encoding="utf-8") as handle:
        json.dump(state, handle, indent=2)


def _pdf_to_documents(file_path: Path, file_hash: str) -> list[Document]:
    reader = PdfReader(str(file_path))
    docs: list[Document] = []

    for page_idx, page in enumerate(reader.pages):
        page_text = (page.extract_text() or "").strip()
        if not page_text:
            continue

        doc_id = f"pdf::{file_path.name}::{file_hash}::{page_idx + 1}"
        docs.append(
            Document(
                text=page_text,
                doc_id=doc_id,
                metadata={
                    "source_type": "pdf",
                    "file_name": file_path.name,
                    "file_path": str(file_path),
                    "page_number": page_idx + 1,
                },
            )
        )
    return docs


def sync_pdf_knowledge_base() -> dict:
    """Incrementally index PDFs from configured KB directory."""
    settings = get_settings()
    if not settings.knowledge_base.enabled:
        return {"indexed_pages": 0, "changed_files": 0, "removed_files": 0}

    kb_dir = Path(settings.knowledge_base.pdf_directory)
    state_file = Path(settings.knowledge_base.state_file)
    state = _load_state(state_file)
    state_files: dict = state.get("files", {})

    pdf_files = sorted(kb_dir.glob("*.pdf")) if kb_dir.exists() else []
    current_paths = {str(path.resolve()) for path in pdf_files}

    client = PersistentClient(path=settings.chroma.persist_dir)
    collection = client.get_or_create_collection(settings.chroma.collection_name)

    removed_files = 0
    for tracked_path, tracked_data in list(state_files.items()):
        if tracked_path not in current_paths:
            old_ids = tracked_data.get("doc_ids", [])
            if old_ids:
                collection.delete(ids=old_ids)
            state_files.pop(tracked_path, None)
            removed_files += 1

    embed_model = HuggingFaceAPIEmbedding(
        model_name=settings.embedding.model_name,
        api_token=settings.embedding.api_token,
        api_base_url=settings.embedding.api_base_url,
    )
    splitter = SentenceSplitter(
        chunk_size=settings.rag.chunk_size,
        chunk_overlap=settings.rag.chunk_overlap,
    )
    vector_store = ChromaVectorStore(chroma_collection=collection)
    storage_context = StorageContext.from_defaults(vector_store=vector_store)

    indexed_pages = 0
    changed_files = 0
    for pdf_file in pdf_files:
        resolved = str(pdf_file.resolve())
        file_hash = _sha256_file(pdf_file)
        previous = state_files.get(resolved)
        if previous and previous.get("sha256") == file_hash:
            continue

        old_ids = previous.get("doc_ids", []) if previous else []
        if old_ids:
            collection.delete(ids=old_ids)

        documents = _pdf_to_documents(pdf_file, file_hash)
        if documents:
            VectorStoreIndex.from_documents(
                documents=documents,
                storage_context=storage_context,
                embed_model=embed_model,
                transformations=[splitter],
                show_progress=True,
            )
            indexed_pages += len(documents)
            state_files[resolved] = {
                "sha256": file_hash,
                "doc_ids": [doc.doc_id for doc in documents],
            }
            changed_files += 1
        else:
            state_files[resolved] = {"sha256": file_hash, "doc_ids": []}

    state["files"] = state_files
    _save_state(state_file, state)
    return {
        "indexed_pages": indexed_pages,
        "changed_files": changed_files,
        "removed_files": removed_files,
    }

