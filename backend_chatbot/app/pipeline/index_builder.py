"""Index build/rebuild logic for Chroma + LlamaIndex."""

from __future__ import annotations

from chromadb import PersistentClient
from llama_index.core import StorageContext, VectorStoreIndex
from llama_index.vector_stores.chroma import ChromaVectorStore

from app.core.config import get_settings
from app.pipeline.chunker import get_sentence_splitter, novel_to_document
from app.pipeline.mongo_loader import load_novels_from_mongo
from app.services.hf_embedding import HuggingFaceAPIEmbedding


def _get_chroma_collection():
    """Create or fetch the configured Chroma collection."""
    settings = get_settings()
    client = PersistentClient(path=settings.chroma.persist_dir)
    return client.get_or_create_collection(settings.chroma.collection_name)


def build_or_refresh_index() -> int:
    """Rebuild the vector index from MongoDB data."""
    settings = get_settings()

    # Step 1: read novels from MongoDB.
    novels = load_novels_from_mongo()
    documents = []
    for novel in novels:
        doc = novel_to_document(novel, settings.mongo.text_fields)
        if doc.text.strip():
            documents.append(doc)
    if not documents:
        return 0

    # Step 2: get Chroma collection and clear old vectors.
    collection = _get_chroma_collection()
    if collection.count() > 0:
        existing_ids = collection.get(include=[])["ids"]
        if existing_ids:
            collection.delete(ids=existing_ids)

    # Step 3: build index with HF router API embeddings (no local torch needed).
    embed_model = HuggingFaceAPIEmbedding(
        model_name=settings.embedding.model_name,
        api_token=settings.embedding.api_token,
        api_base_url=settings.embedding.api_base_url,
    )
    vector_store = ChromaVectorStore(chroma_collection=collection)
    storage_context = StorageContext.from_defaults(vector_store=vector_store)
    splitter = get_sentence_splitter()

    VectorStoreIndex.from_documents(
        documents=documents,
        storage_context=storage_context,
        embed_model=embed_model,
        transformations=[splitter],
        show_progress=True,
    )
    return len(documents)
