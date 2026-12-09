from fastapi import APIRouter, HTTPException, Request

from app.core.logger import logger
from app.core.rate_limiter import limiter

from app.models.chat import (
    ChatRequest,
    ChatResponse,
)

from app.rag.pipeline import get_rag_pipeline

from app.services.memory_service import (
    get_memory_service,
)


router = APIRouter(
    prefix="/chat",
    tags=["AI Assistant"],
)


@router.post(
    "/",
    response_model=ChatResponse,
)
@limiter.limit("10/minute")
def chat(
    request: Request,
    payload: ChatRequest,
):
    try:
        pipeline = get_rag_pipeline()

        return pipeline.generate_answer(
            message=payload.message,
            session_id=payload.session_id,
        )

    except Exception as error:
        logger.error(
            "Chat request failed: %s",
            type(error).__name__,
        )

        raise HTTPException(
            status_code=503,
            detail=(
                "The AI assistant is temporarily "
                "unavailable. Please try again."
            ),
        ) from error


@router.delete("/session/{session_id}")
@limiter.limit("10/minute")
def clear_session(
    request: Request,
    session_id: str,
):
    memory = get_memory_service()

    memory.clear_session(session_id)

    return {
        "status": "success",
        "message": "Conversation cleared.",
        "session_id": session_id,
    }