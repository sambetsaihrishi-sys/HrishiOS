import json

from pathlib import Path

from app.core.logger import logger

from app.models.document import (
    DocumentChunk,
    IngestionResult,
)

from app.rag.document_loader import DocumentLoader
from app.rag.privacy_filter import PrivacyFilter
from app.rag.text_processor import TextProcessor
from app.rag.chunker import DocumentChunker


class IngestionPipeline:

    def __init__(self):

        self.loader = DocumentLoader()

        self.privacy_filter = PrivacyFilter()

        self.processor = TextProcessor()

        self.chunker = DocumentChunker()

    def ingest(
        self,
        directory: str = "data/documents",
    ) -> IngestionResult:

        logger.info(
            "Starting document ingestion"
        )

        pages = self.loader.load_directory(
            directory
        )

        if not pages:

            raise ValueError(
                "No readable PDF content found."
            )

        all_chunks: list[DocumentChunk] = []

        detected_sections: set[str] = set()

        documents: set[str] = set()

        for page in pages:

            documents.add(page.source)

            cleaned_text = self.processor.clean(
                page.text
            )

            sanitized_text = (
                self.privacy_filter.sanitize(
                    cleaned_text
                )
            )

            sections = (
                self.processor.extract_sections(
                    sanitized_text
                )
            )

            for section in sections:

                section_name = section["section"]

                if section_name == "General":
                    continue

                detected_sections.add(
                    section_name
                )

                chunks = self.chunker.create_chunks(
                    source=page.source,
                    page_number=page.page_number,
                    section=section_name,
                    content=section["content"],
                )

                all_chunks.extend(chunks)

        if not all_chunks:

            raise ValueError(
                "No supported resume sections found."
            )

        result = IngestionResult(
            status="success",
            documents_processed=len(documents),
            pages_processed=len(pages),
            chunks_created=len(all_chunks),
            sections_detected=sorted(
                detected_sections
            ),
            chunks=all_chunks,
        )

        logger.info(
            "Ingestion complete: %s chunks created",
            result.chunks_created,
        )

        return result

    def save_chunks(
        self,
        result: IngestionResult,
        output_path: str = "data/knowledge_base.json",
    ) -> Path:

        path = Path(output_path)

        path.parent.mkdir(
            parents=True,
            exist_ok=True,
        )

        path.write_text(
            json.dumps(
                result.model_dump(),
                indent=4,
                ensure_ascii=False,
            ),
            encoding="utf-8",
        )

        logger.info(
            "Knowledge base saved to %s",
            path,
        )

        return path