"""RAG query execution logic."""

from __future__ import annotations

import textwrap

from chromadb import PersistentClient
from llama_index.core import StorageContext, VectorStoreIndex
from llama_index.vector_stores.chroma import ChromaVectorStore

from app.core.config import get_settings
from app.schemas.chat import ChatSource
from app.services.hf_embedding import HuggingFaceAPIEmbedding
from app.services.llm import generate_answer


def _build_prompt(question: str, contexts: list[str]) -> str:
    """Create an instruction prompt for grounded QA."""
    context_block = "\n\n---\n\n".join(contexts) if contexts else "No context found."
    return (
        "You are an assistant for an English novel website.\n"
        "Answer only using the provided context.\n"
        "If context is missing, say you don't know and suggest re-indexing.\n\n"
        f"Context:\n{context_block}\n\n"
        f"Question: {question}\n"
        "Answer:"
    )


def _pretty_print_payload(question: str, contexts: list[str], prompt: str) -> None:
    """Pretty-print retrieval chunks and final prompt for debugging."""
    divider = "=" * 100
    section = "-" * 100

    # Use print() so the output always appears in the uvicorn terminal.
    # This is intentionally verbose because you asked for "show everything".
    print(divider, flush=True)
    print("RAG DEBUG :: Retrieved chunks sent to LLM", flush=True)
    print(f"Question: {question}", flush=True)
    print(f"Total chunks: {len(contexts)}", flush=True)
    print(section, flush=True)

    if not contexts:
        print("No chunks retrieved.", flush=True)
    else:
        for idx, context in enumerate(contexts, start=1):
            print(f"Chunk #{idx}", flush=True)
            wrapped_context = textwrap.fill(
                context,
                width=110,
                replace_whitespace=False,
                drop_whitespace=False,
            )
            print(wrapped_context, flush=True)
            print(section, flush=True)

    print("RAG DEBUG :: Full prompt sent to LLM", flush=True)
    print(section, flush=True)
    wrapped_prompt = textwrap.fill(
        prompt,
        width=110,
        replace_whitespace=False,
        drop_whitespace=False,
    )
    print(wrapped_prompt, flush=True)
    print(divider, flush=True)


def run_chat_query(question: str) -> dict:
    """Retrieve relevant nodes from Chroma and generate final answer."""
    settings = get_settings()

    # Step 1: open vector store.
    client = PersistentClient(path=settings.chroma.persist_dir)
    collection = client.get_or_create_collection(settings.chroma.collection_name)
    if collection.count() == 0:
        raise ValueError("Index is empty. Call /api/ingest first.")

    # Step 2: create retriever from existing index.
    vector_store = ChromaVectorStore(chroma_collection=collection)
    embed_model = HuggingFaceAPIEmbedding(
        model_name=settings.embedding.model_name,
        api_token=settings.embedding.api_token,
        api_base_url=settings.embedding.api_base_url,
    )
    storage_context = StorageContext.from_defaults(vector_store=vector_store)
    index = VectorStoreIndex.from_vector_store(
        vector_store=vector_store,
        storage_context=storage_context,
        embed_model=embed_model,
    )
    retriever = index.as_retriever(similarity_top_k=settings.rag.top_k)
    nodes = retriever.retrieve(question)

    contexts: list[str] = []
    sources: list[ChatSource] = []
    for node in nodes:
        text = node.get_content().strip()
        if text:
            contexts.append(text)
        title = str(node.metadata.get("title", "Untitled"))
        source_id = str(getattr(node, "node_id", title))
        score = float(node.score) if node.score is not None else None
        sources.append(ChatSource(id=source_id, title=title, score=score))

    # Step 3: ask LLM to answer using retrieved context.
    prompt = _build_prompt(question, contexts)
    _pretty_print_payload(question=question, contexts=contexts, prompt=prompt)
    answer = generate_answer(prompt)
    return {"answer": answer, "sources": sources}
