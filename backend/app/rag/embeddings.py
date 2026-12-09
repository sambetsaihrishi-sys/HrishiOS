import math
from functools import lru_cache

import httpx

from app.core.config import settings
from app.core.logger import logger


class EmbeddingService:

    def __init__(self):
        if not settings.gemini_api_key:
            raise ValueError(
                "GEMINI_API_KEY is not configured."
            )

        self.dimension = settings.embedding_dimension
        self.model = settings.embedding_model

        self.base_url = (
            "https://generativelanguage.googleapis.com/v1beta"
        )

        self.headers = {
            "x-goog-api-key": settings.gemini_api_key,
            "Content-Type": "application/json",
        }

        logger.info(
            "Gemini embedding service initialized: %s",
            self.model,
        )

    def normalize(
        self,
        embedding: list[float],
    ) -> list[float]:

        magnitude = math.sqrt(
            sum(value * value for value in embedding)
        )

        if magnitude == 0:
            raise ValueError("Received a zero embedding.")

        return [
            value / magnitude
            for value in embedding
        ]

    def embed_text(
        self,
        text: str,
        task_type: str = "RETRIEVAL_QUERY",
    ) -> list[float]:

        if not text.strip():
            raise ValueError(
                "Cannot embed empty text."
            )

        url = (
            f"{self.base_url}/models/"
            f"{self.model}:embedContent"
        )

        payload = {
            "model": f"models/{self.model}",
            "content": {
                "parts": [
                    {
                        "text": text,
                    }
                ]
            },
            "taskType": task_type,
            "outputDimensionality": self.dimension,
        }

        with httpx.Client(timeout=60.0) as client:
            response = client.post(
                url,
                headers=self.headers,
                json=payload,
            )

        response.raise_for_status()

        result = response.json()

        embedding = result["embedding"]["values"]

        if len(embedding) != self.dimension:
            raise ValueError(
                "Unexpected embedding dimension."
            )

        return self.normalize(embedding)

    def embed_batch(
        self,
        texts: list[str],
    ) -> list[list[float]]:

        if not texts:
            return []

        embeddings: list[list[float]] = []

        for index, text in enumerate(
            texts,
            start=1,
        ):
            logger.info(
                "Embedding document %s/%s",
                index,
                len(texts),
            )

            embedding = self.embed_text(
                text,
                task_type="RETRIEVAL_DOCUMENT",
            )

            embeddings.append(embedding)

        return embeddings


@lru_cache(maxsize=1)
def get_embedding_service() -> EmbeddingService:
    return EmbeddingService()