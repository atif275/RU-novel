"""Document transformation and chunking helpers."""

from __future__ import annotations

from llama_index.core import Document
from llama_index.core.node_parser import SentenceSplitter

from app.core.config import get_settings


def novel_to_document(novel: dict, text_fields: list[str]) -> Document:
    """Convert one MongoDB novel dict into a LlamaIndex Document.

    The RU Novel schema keeps long text in chapters[].content.
    We flatten chapter titles and chapter content into a single text body.
    """
    settings = get_settings()
    chunks: list[str] = []
    for field in text_fields:
        value = novel.get(field)
        if value is None:
            continue
        text = str(value).strip()
        if text:
            chunks.append(f"{field}: {text}")

    chapters = novel.get("chapters", [])
    for index, chapter in enumerate(chapters):
        if not isinstance(chapter, dict):
            continue
        chapter_title = str(chapter.get(settings.mongo.chapter_title_field, "")).strip()
        chapter_content = str(
            chapter.get(settings.mongo.chapter_content_field, "")
        ).strip()
        if chapter_title:
            chunks.append(f"chapter_{index + 1}_title: {chapter_title}")
        if chapter_content:
            chunks.append(f"chapter_{index + 1}_content: {chapter_content}")

    joined_text = "\n".join(chunks).strip()
    novel_id = str(novel.get("_id", "unknown"))
    genres = novel.get("genres", [])
    if isinstance(genres, list):
        genre_text = ", ".join(str(item) for item in genres if str(item).strip())
    else:
        genre_text = str(genres)

    return Document(
        text=joined_text,
        doc_id=novel_id,
        metadata={
            "title": str(novel.get("title", "Untitled")),
            "author": str(novel.get("author", "Unknown")),
            "genre": genre_text or "Unknown",
            "url": str(novel.get("url", "")),
            "source_collection": str(novel.get("_source_collection", "unknown")),
            "chapter_count": len(chapters) if isinstance(chapters, list) else 0,
        },
    )


def get_sentence_splitter() -> SentenceSplitter:
    """Build the chunker from config values."""
    settings = get_settings()
    return SentenceSplitter(
        chunk_size=settings.rag.chunk_size,
        chunk_overlap=settings.rag.chunk_overlap,
    )
