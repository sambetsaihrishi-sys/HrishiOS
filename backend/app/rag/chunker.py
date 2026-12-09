from uuid import NAMESPACE_URL, uuid5

from app.core.config import settings
from app.models.document import DocumentChunk


class DocumentChunker:

    def __init__(
        self,
        chunk_size: int = settings.chunk_size,
        chunk_overlap: int = settings.chunk_overlap,
    ):

        if chunk_size <= 0:
            raise ValueError(
                "Chunk size must be positive."
            )

        if not 0 <= chunk_overlap < chunk_size:
            raise ValueError(
                "Invalid chunk overlap."
            )

        self.chunk_size = chunk_size
        self.chunk_overlap = chunk_overlap

    def split_text(
        self,
        text: str,
    ) -> list[str]:

        text = text.strip()

        if not text:
            return []

        if len(text) <= self.chunk_size:
            return [text]

        chunks: list[str] = []

        start = 0
        text_length = len(text)

        while start < text_length:

            end = min(
                start + self.chunk_size,
                text_length,
            )

            if end < text_length:

                minimum_boundary = (
                    start + self.chunk_size // 2
                )

                boundary = text.rfind(
                    "\n",
                    minimum_boundary,
                    end,
                )

                if boundary == -1:

                    boundary = text.rfind(
                        " ",
                        minimum_boundary,
                        end,
                    )

                if boundary > start:
                    end = boundary

            content = text[start:end].strip()

            if content:
                chunks.append(content)

            if end >= text_length:
                break

            next_start = end - self.chunk_overlap

            start = max(
                start + 1,
                next_start,
            )

        return chunks

    def create_chunks(
        self,
        source: str,
        page_number: int,
        section: str,
        content: str,
    ) -> list[DocumentChunk]:

        text_chunks = self.split_text(content)

        chunks: list[DocumentChunk] = []

        for index, text in enumerate(text_chunks):

            chunk_key = (
                f"{source}:"
                f"{page_number}:"
                f"{section}:"
                f"{index}:"
                f"{text}"
            )

            chunk_id = str(
                uuid5(
                    NAMESPACE_URL,
                    chunk_key,
                )
            )

            chunks.append(
                DocumentChunk(
                    id=chunk_id,
                    source=source,
                    page_number=page_number,
                    section=section,
                    content=text,
                    metadata={
                        "chunk_index": index,
                        "character_count": len(text),
                        "source_type": "resume",
                    },
                )
            )

        return chunks