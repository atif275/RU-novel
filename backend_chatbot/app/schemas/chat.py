"""Pydantic models for API contracts."""

from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    """Incoming request payload for chat endpoint."""

    message: str = Field(..., min_length=1, description="User question.")


class ChatSource(BaseModel):
    """Source metadata to help frontend display where answer came from."""

    id: str
    title: str
    score: float | None = None


class ChatResponse(BaseModel):
    """Outgoing chat response."""

    answer: str
    sources: list[ChatSource]


class IngestResponse(BaseModel):
    """Ingest endpoint response payload."""

    status: str
    indexed_documents: int
    message: str
