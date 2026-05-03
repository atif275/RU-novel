"""Configuration loader.

We keep all project settings in a single YAML file and allow
environment-variable overrides for secrets and deployment-specific values.
"""

from __future__ import annotations

import os
import re
from functools import lru_cache
from pathlib import Path

import yaml
from dotenv import load_dotenv
from pydantic import BaseModel, Field


class AppConfig(BaseModel):
    name: str = "RU Novel Chatbot Backend"
    host: str = "0.0.0.0"
    port: int = 8000
    debug: bool = False


class MongoConfig(BaseModel):
    uri: str = "mongodb://localhost:27017"
    db_name: str = "test"
    collection_name: str = "bookthreads"
    include_approved_submissions: bool = False
    submissions_collection_name: str = "submissions"
    text_fields: list[str] = Field(
        default_factory=lambda: ["title", "author", "synopsis", "description"]
    )
    chapter_title_field: str = "title"
    chapter_content_field: str = "content"


class ChromaConfig(BaseModel):
    persist_dir: str = "backend/chroma_data"
    collection_name: str = "novels_index"


class KnowledgeBaseConfig(BaseModel):
    enabled: bool = True
    pdf_directory: str = "backend/knowledge_base"
    auto_embed_on_startup: bool = False
    state_file: str = "backend/chroma_data/pdf_ingest_state.json"


class EmbeddingConfig(BaseModel):
    model_name: str = "BAAI/bge-small-en-v1.5"
    batch_size: int = 32
    provider: str = "huggingface_api"
    api_base_url: str = "https://router.huggingface.co/hf-inference/models"
    api_token: str = ""


class LLMConfig(BaseModel):
    model: str = "qwen/qwen3-32b"
    groq_api_key: str = ""
    groq_base_url: str = "https://api.groq.com/openai/v1"
    max_new_tokens: int = 350
    temperature: float = 0.2
    top_p: float = 0.9
    timeout_seconds: int = 60


class RagConfig(BaseModel):
    chunk_size: int = 900
    chunk_overlap: int = 120
    top_k: int = 4
    similarity_cutoff: float = 0.0


class SecurityConfig(BaseModel):
    cors_origins: list[str] = Field(default_factory=lambda: ["*"])
    rate_limit_per_minute: int = 60


class LoggingConfig(BaseModel):
    level: str = "INFO"


class Settings(BaseModel):
    app: AppConfig = Field(default_factory=AppConfig)
    mongo: MongoConfig = Field(default_factory=MongoConfig)
    chroma: ChromaConfig = Field(default_factory=ChromaConfig)
    knowledge_base: KnowledgeBaseConfig = Field(default_factory=KnowledgeBaseConfig)
    embedding: EmbeddingConfig = Field(default_factory=EmbeddingConfig)
    llm: LLMConfig = Field(default_factory=LLMConfig)
    rag: RagConfig = Field(default_factory=RagConfig)
    security: SecurityConfig = Field(default_factory=SecurityConfig)
    logging: LoggingConfig = Field(default_factory=LoggingConfig)


_ENV_PATTERN = re.compile(r"^\$\{([A-Z0-9_]+)(?::([^}]*))?\}$")


def _resolve_env_placeholders(value):
    """Resolve ${ENV_VAR:default} placeholders from YAML recursively."""
    if isinstance(value, dict):
        return {key: _resolve_env_placeholders(val) for key, val in value.items()}
    if isinstance(value, list):
        return [_resolve_env_placeholders(item) for item in value]
    if isinstance(value, str):
        match = _ENV_PATTERN.match(value.strip())
        if not match:
            return value
        env_key, default_value = match.groups()
        return os.getenv(env_key, default_value if default_value is not None else "")
    return value


def _apply_env_overrides(data: dict) -> dict:
    """Apply simple env var overrides for secret/runtime values."""
    data.setdefault("mongo", {})
    data.setdefault("llm", {})
    data.setdefault("app", {})
    data.setdefault("chroma", {})
    data.setdefault("knowledge_base", {})

    # Support both chatbot env naming and existing novel-backend naming.
    if os.getenv("MONGO_URI"):
        data["mongo"]["uri"] = os.getenv("MONGO_URI")
    elif os.getenv("MONGODB_URI"):
        data["mongo"]["uri"] = os.getenv("MONGODB_URI")
    if os.getenv("MONGO_DB_NAME"):
        data["mongo"]["db_name"] = os.getenv("MONGO_DB_NAME")
    if os.getenv("MONGO_COLLECTION_NAME"):
        data["mongo"]["collection_name"] = os.getenv("MONGO_COLLECTION_NAME")
    if os.getenv("MONGO_SUBMISSIONS_COLLECTION"):
        data["mongo"]["submissions_collection_name"] = os.getenv(
            "MONGO_SUBMISSIONS_COLLECTION"
        )
    if os.getenv("INCLUDE_APPROVED_SUBMISSIONS"):
        data["mongo"]["include_approved_submissions"] = (
            os.getenv("INCLUDE_APPROVED_SUBMISSIONS", "false").lower() == "true"
        )
    if os.getenv("GROQ_API_KEY"):
        data["llm"]["groq_api_key"] = os.getenv("GROQ_API_KEY")
    if os.getenv("GROQ_BASE_URL"):
        data["llm"]["groq_base_url"] = os.getenv("GROQ_BASE_URL")
    if os.getenv("LLM_MODEL"):
        data["llm"]["model"] = os.getenv("LLM_MODEL")
    if os.getenv("EMBEDDING_MODEL"):
        data.setdefault("embedding", {})
        data["embedding"]["model_name"] = os.getenv("EMBEDDING_MODEL")
    if os.getenv("HF_API_TOKEN"):
        data.setdefault("embedding", {})
        data["embedding"]["api_token"] = os.getenv("HF_API_TOKEN")
    if os.getenv("HF_ROUTER_BASE_URL"):
        data.setdefault("embedding", {})
        data["embedding"]["api_base_url"] = os.getenv("HF_ROUTER_BASE_URL")
    # Accept either APP_PORT (chatbot) or PORT (existing backend style).
    if os.getenv("APP_PORT"):
        data["app"]["port"] = int(os.getenv("APP_PORT", "8000"))
    elif os.getenv("PORT"):
        data["app"]["port"] = int(os.getenv("PORT", "8000"))
    if os.getenv("CHROMA_PERSIST_DIR"):
        data["chroma"]["persist_dir"] = os.getenv("CHROMA_PERSIST_DIR")
    if os.getenv("KB_ENABLED"):
        data["knowledge_base"]["enabled"] = os.getenv("KB_ENABLED", "true").lower() == "true"
    if os.getenv("KB_PDF_DIRECTORY"):
        data["knowledge_base"]["pdf_directory"] = os.getenv("KB_PDF_DIRECTORY")
    if os.getenv("KB_AUTO_EMBED_ON_STARTUP"):
        data["knowledge_base"]["auto_embed_on_startup"] = (
            os.getenv("KB_AUTO_EMBED_ON_STARTUP", "false").lower() == "true"
        )
    if os.getenv("KB_STATE_FILE"):
        data["knowledge_base"]["state_file"] = os.getenv("KB_STATE_FILE")

    return data


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Load settings from YAML config and env overrides."""
    root_dir = Path(__file__).resolve().parents[2]
    load_dotenv(dotenv_path=root_dir / ".env")
    config_path = root_dir / "config" / "config.yaml"
    with config_path.open("r", encoding="utf-8") as file:
        config_data = yaml.safe_load(file) or {}

    config_data = _resolve_env_placeholders(config_data)
    config_data = _apply_env_overrides(config_data)
    return Settings(**config_data)
