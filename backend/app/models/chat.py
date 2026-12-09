from uuid import uuid4

from pydantic import BaseModel, Field


class ChatRequest(BaseModel):

    message: str = Field(
        min_length=1,
        max_length=1500,
    )

    session_id: str = Field(
        default_factory=lambda: str(uuid4()),
        min_length=1,
        max_length=100,
    )


class SourceCitation(BaseModel):

    id: int
    source: str
    section: str
    page_number: int
    similarity_score: float


class TokenUsage(BaseModel):

    prompt_tokens: int = 0
    completion_tokens: int = 0
    total_tokens: int = 0


class ChatResponse(BaseModel):

    session_id: str
    answer: str
    sources: list[SourceCitation]

    model: str

    latency_ms: float

    usage: TokenUsage = Field(
        default_factory=TokenUsage
    )

    status: str = "success"


class ConversationMessage(BaseModel):

    role: str
    content: str