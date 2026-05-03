"""Ingestion API routes."""

from fastapi import APIRouter, HTTPException

from app.pipeline.index_builder import build_or_refresh_index
from app.pipeline.pdf_kb import sync_pdf_knowledge_base
from app.schemas.chat import IngestResponse

router = APIRouter(tags=["ingest"])


@router.post("/ingest", response_model=IngestResponse)
async def ingest(include_pdfs: bool = True) -> IngestResponse:
    """Rebuild Mongo index and optionally sync PDF knowledge base."""
    try:
        indexed_count = build_or_refresh_index()
        pdf_result = {"indexed_pages": 0, "changed_files": 0, "removed_files": 0}
        if include_pdfs:
            pdf_result = sync_pdf_knowledge_base()
        return IngestResponse(
            status="success",
            indexed_documents=indexed_count,
            message=(
                "Index rebuilt successfully. "
                f"PDF pages indexed: {pdf_result['indexed_pages']}, "
                f"PDF files changed: {pdf_result['changed_files']}, "
                f"PDF files removed: {pdf_result['removed_files']}."
            ),
        )
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(status_code=500, detail=f"Ingest failed: {exc}") from exc
