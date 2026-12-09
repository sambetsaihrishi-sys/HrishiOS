from pathlib import Path

from app.core.logger import logger
from app.models.document import IngestionResult
from app.rag.embeddings import get_embedding_service
from app.rag.vector_store import get_vector_store


class KnowledgeIndexer:

    def __init__(self):
        self.embedding_service = get_embedding_service()
        self.vector_store = get_vector_store()

    def load_knowledge_base(
        self,
        file_path: str = "data/knowledge_base.json",
    ) -> IngestionResult:

        path = Path(file_path)

        if not path.exists():
            raise FileNotFoundError(
                "Knowledge base not found. "
                "Run python ingest.py first."
            )

        content = path.read_text(
            encoding="utf-8"
        )

        return IngestionResult.model_validate_json(
            content
        )

    def build_index(
        self,
        rebuild: bool = False,
    ) -> dict:

        knowledge_base = self.load_knowledge_base()

        chunks = knowledge_base.chunks

        if not chunks:
            raise ValueError(
                "Knowledge base contains no chunks."
            )

        texts = [
            f"{chunk.section}\n{chunk.content}"
            for chunk in chunks
        ]

        logger.info(
            "Generating embeddings for %s chunks",
            len(chunks),
        )

        embeddings = self.embedding_service.embed_batch(
            texts
        )

        if rebuild:
            logger.info(
                "Rebuilding knowledge collection"
            )

            self.vector_store.reset_collection()

        indexed_count = self.vector_store.add_documents(
            chunks,
            embeddings,
        )

        statistics = self.vector_store.get_statistics()

        return {
            "status": "success",
            "chunks_processed": len(chunks),
            "vectors_indexed": indexed_count,
            **statistics,
        }