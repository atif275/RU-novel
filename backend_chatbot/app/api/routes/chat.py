"""Chat API routes."""

from fastapi import APIRouter, HTTPException

from app.pipeline.query_engine import run_chat_query
from app.schemas.chat import ChatRequest, ChatResponse

router = APIRouter(tags=["chat"])


@router.post("/chat", response_model=ChatResponse)
async def chat(payload: ChatRequest) -> ChatResponse:
    """Run a RAG query and return the assistant response."""
    try:
        result = run_chat_query(payload.message)
        return ChatResponse(
            answer=result["answer"],
            sources=result["sources"],
        )
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(status_code=500, detail=f"Chat failed: {exc}") from exc
