from app.core.config import settings

from app.rag.embeddings import get_embedding_service
from app.rag.vector_store import get_vector_store


class SemanticRetriever:

    def __init__(self):
        self.embedding_service = get_embedding_service()
        self.vector_store = get_vector_store()

    def retrieve(
        self,
        query: str,
        top_k: int = settings.retrieval_top_k,
    ) -> list[dict]:

        query = query.strip()

        if not query:
            raise ValueError(
                "Query cannot be empty."
            )

        if not 1 <= top_k <= 20:
            raise ValueError(
                "top_k must be between 1 and 20."
            )

        query_vector = self.embedding_service.embed_text(
            query
        )

        results = self.vector_store.search(
            query_vector=query_vector,
            limit=top_k,
        )

        return results

    def build_context(
        self,
        documents: list[dict],
    ) -> str:

        context_blocks = []

        for index, document in enumerate(
            documents,
            start=1,
        ):

            block = (
                f"[Source {index}]\n"
                f"Document: {document['source']}\n"
                f"Section: {document['section']}\n"
                f"Page: {document['page_number']}\n"
                f"Content:\n{document['content']}"
            )

            context_blocks.append(block)

        return "\n\n".join(context_blocks)