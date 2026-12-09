from functools import lru_cache
from pathlib import Path

from qdrant_client import QdrantClient
from qdrant_client.models import (
    Distance,
    VectorParams,
    PointStruct,
)

from app.core.config import settings
from app.core.logger import logger
from app.models.document import DocumentChunk


class VectorStore:

    def __init__(self):
        storage_path = Path(settings.qdrant_path)

        storage_path.mkdir(
            parents=True,
            exist_ok=True,
        )

        self.collection_name = settings.qdrant_collection

        self.client = QdrantClient(
            path=str(storage_path)
        )

        logger.info(
            "Qdrant storage initialized: %s",
            storage_path,
        )

        self.initialize_collection()

    def initialize_collection(self):
        exists = self.client.collection_exists(
            self.collection_name
        )

        if not exists:
            self.client.create_collection(
                collection_name=self.collection_name,
                vectors_config=VectorParams(
                    size=settings.embedding_dimension,
                    distance=Distance.COSINE,
                ),
            )

            logger.info(
                "Created collection: %s",
                self.collection_name,
            )

        else:
            logger.info(
                "Collection already exists: %s",
                self.collection_name,
            )

    def reset_collection(self):
        if self.client.collection_exists(
            self.collection_name
        ):
            self.client.delete_collection(
                self.collection_name
            )

        self.initialize_collection()

    def add_documents(
        self,
        chunks: list[DocumentChunk],
        embeddings: list[list[float]],
    ) -> int:

        if len(chunks) != len(embeddings):
            raise ValueError(
                "Chunk and embedding counts do not match."
            )

        if not chunks:
            return 0

        points = []

        for chunk, embedding in zip(chunks, embeddings):

            if len(embedding) != settings.embedding_dimension:
                raise ValueError(
                    "Invalid embedding dimension."
                )

            point = PointStruct(
                id=chunk.id,
                vector=embedding,
                payload={
                    "source": chunk.source,
                    "page_number": chunk.page_number,
                    "section": chunk.section,
                    "content": chunk.content,
                    "metadata": chunk.metadata,
                },
            )

            points.append(point)

        self.client.upsert(
            collection_name=self.collection_name,
            points=points,
            wait=True,
        )

        logger.info(
            "Stored %s vectors in Qdrant",
            len(points),
        )

        return len(points)

    def search(
        self,
        query_vector: list[float],
        limit: int = settings.retrieval_top_k,
    ) -> list[dict]:

        if len(query_vector) != settings.embedding_dimension:
            raise ValueError(
                "Invalid query embedding dimension."
            )

        results = self.client.query_points(
            collection_name=self.collection_name,
            query=query_vector,
            limit=limit,
            with_payload=True,
            with_vectors=False,
        )

        documents = []

        for point in results.points:
            payload = point.payload or {}

            documents.append(
                {
                    "id": str(point.id),
                    "score": float(point.score),
                    "source": payload.get("source"),
                    "page_number": payload.get("page_number"),
                    "section": payload.get("section"),
                    "content": payload.get("content"),
                    "metadata": payload.get("metadata", {}),
                }
            )

        return documents

    def get_statistics(self) -> dict:
        count = self.client.count(
            collection_name=self.collection_name,
            exact=True,
        )

        return {
            "collection": self.collection_name,
            "vectors_count": count.count,
            "embedding_dimension": settings.embedding_dimension,
            "distance_metric": "Cosine",
            "storage": "Local persistent Qdrant",
        }

    def close(self):
        self.client.close()


@lru_cache(maxsize=1)
def get_vector_store() -> VectorStore:
    return VectorStore()