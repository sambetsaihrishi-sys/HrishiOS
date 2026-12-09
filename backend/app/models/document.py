from pydantic import BaseModel, Field


class DocumentPage(BaseModel):

    source: str
    page_number: int
    text: str


class DocumentChunk(BaseModel):

    id: str
    source: str
    page_number: int
    section: str
    content: str

    metadata: dict[str, str | int] = Field(
        default_factory=dict
    )


class IngestionResult(BaseModel):

    status: str
    documents_processed: int
    pages_processed: int
    chunks_created: int
    sections_detected: list[str]

    chunks: list[DocumentChunk] = Field(
        default_factory=list
    )