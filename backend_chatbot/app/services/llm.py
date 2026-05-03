"""Groq LLM wrapper."""

from __future__ import annotations

import requests

from app.core.config import get_settings


def generate_answer(prompt: str) -> str:
    """Generate an answer with Groq chat-completions API."""
    settings = get_settings()
    api_key = settings.llm.groq_api_key
    if not api_key:
        raise ValueError("Groq API key is missing. Set llm.groq_api_key or GROQ_API_KEY.")

    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }
    payload = {
        "model": settings.llm.model,
        "messages": [
            {"role": "system", "content": "You are a grounded and helpful assistant."},
            {"role": "user", "content": prompt},
        ],
        "temperature": settings.llm.temperature,
        "max_completion_tokens": settings.llm.max_new_tokens,
        "top_p": settings.llm.top_p,
        "stream": False,
    }

    response = requests.post(
        f"{settings.llm.groq_base_url}/chat/completions",
        headers=headers,
        json=payload,
        timeout=settings.llm.timeout_seconds,
    )
    response.raise_for_status()
    data = response.json()
    return str(data["choices"][0]["message"]["content"]).strip()
