"""FastAPI application entrypoint.

This file wires routers and app-level middleware.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.chat import router as chat_router
from app.api.routes.ingest import router as ingest_router
from app.core.config import get_settings
from app.pipeline.pdf_kb import sync_pdf_knowledge_base


def create_app() -> FastAPI:
    """Create and configure the FastAPI app instance."""
    settings = get_settings()

    app = FastAPI(
        title=settings.app.name,
        debug=settings.app.debug,
        version="0.1.0",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.security.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/health")
    async def health_check() -> dict:
        return {"status": "ok"}

    @app.on_event("startup")
    async def startup_tasks() -> None:
        # Optional behavior: embed/sync PDFs at app startup.
        if settings.knowledge_base.auto_embed_on_startup:
            sync_pdf_knowledge_base()

    app.include_router(ingest_router, prefix="/api")
    app.include_router(chat_router, prefix="/api")
    return app


app = create_app()
