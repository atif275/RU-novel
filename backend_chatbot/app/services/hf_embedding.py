"""Hugging Face router-based embedding model for LlamaIndex."""

from __future__ import annotations

from typing import Any

import requests
from llama_index.core.base.embeddings.base import BaseEmbedding
from pydantic import Field


class HuggingFaceAPIEmbedding(BaseEmbedding):
    """Embedding adapter that calls HF router feature-extraction endpoint."""

    model_name: str = Field(default="BAAI/bge-small-en-v1.5")
    api_token: str = Field(default="")
    api_base_url: str = Field(
        default="https://router.huggingface.co/hf-inference/models"
    )
    timeout_seconds: int = Field(default=60)

    @classmethod
    def class_name(cls) -> str:
        return "HuggingFaceAPIEmbedding"

    def _embed(self, text: str) -> list[float]:
        if not self.api_token:
            raise ValueError(
                "HF embedding token missing. Set embedding.api_token or HF_API_TOKEN."
            )

        url = f"{self.api_base_url}/{self.model_name}/pipeline/feature-extraction"
        headers = {
            "Authorization": f"Bearer {self.api_token}",
            "Content-Type": "application/json",
        }
        payload: dict[str, Any] = {"inputs": text}
        response = requests.post(
            url, headers=headers, json=payload, timeout=self.timeout_seconds
        )
        response.raise_for_status()
        data = response.json()

        # Common output shape: [float, ...]
        if isinstance(data, list) and data and isinstance(data[0], (float, int)):
            return [float(value) for value in data]

        # Some models return nested token embeddings: [[...], [...]]
        if isinstance(data, list) and data and isinstance(data[0], list):
            vectors = [[float(v) for v in row] for row in data if isinstance(row, list)]
            if not vectors:
                return []
            dim = len(vectors[0])
            mean_vec = [0.0] * dim
            for vec in vectors:
                for idx, value in enumerate(vec[:dim]):
                    mean_vec[idx] += value
            return [value / len(vectors) for value in mean_vec]

        raise ValueError(f"Unexpected embedding response: {data}")

    def _get_query_embedding(self, query: str) -> list[float]:
        return self._embed(query)

    def _get_text_embedding(self, text: str) -> list[float]:
        return self._embed(text)

    async def _aget_query_embedding(self, query: str) -> list[float]:
        return self._embed(query)

    async def _aget_text_embedding(self, text: str) -> list[float]:
        return self._embed(text)

