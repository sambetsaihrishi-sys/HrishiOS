from pathlib import Path

from pypdf import PdfReader

from app.core.logger import logger
from app.models.document import DocumentPage


class DocumentLoader:

    def load_pdf(
        self,
        file_path: str | Path,
    ) -> list[DocumentPage]:

        path = Path(file_path)

        if not path.exists():
            raise FileNotFoundError(
                f"Document not found: {path.name}"
            )

        if path.suffix.lower() != ".pdf":
            raise ValueError(
                "Only PDF documents are supported."
            )

        reader = PdfReader(str(path))

        pages: list[DocumentPage] = []

        for index, page in enumerate(
            reader.pages,
            start=1,
        ):

            text = page.extract_text() or ""

            if not text.strip():
                continue

            pages.append(
                DocumentPage(
                    source=path.name,
                    page_number=index,
                    text=text,
                )
            )

        logger.info(
            "Loaded %s text pages from %s",
            len(pages),
            path.name,
        )

        return pages

    def load_directory(
        self,
        directory: str | Path,
    ) -> list[DocumentPage]:

        path = Path(directory)

        if not path.exists():
            raise FileNotFoundError(
                "Document directory not found."
            )

        pages: list[DocumentPage] = []

        for file_path in sorted(path.glob("*.pdf")):

            pages.extend(
                self.load_pdf(file_path)
            )

        return pages