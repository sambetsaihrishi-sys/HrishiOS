from datetime import datetime, timezone

from fastapi import APIRouter

from app.core.config import settings


router = APIRouter(
    prefix="/health",
    tags=["Health"],
)


@router.get("/")
async def health_check():
    return {
        "status": "healthy",
        "service": settings.app_name,
        "version": settings.app_version,
        "environment": settings.app_env,
        "timestamp": datetime.now(
            timezone.utc
        ).isoformat(),
    }


@router.get("/services")
async def service_status():
    return {
        "backend": "online",
        "llm_configured": bool(
            settings.groq_api_key
            and settings.groq_model
        ),
        "embedding_model": settings.embedding_model,
        "embedding_dimension": settings.embedding_dimension,
        "vector_database": "Qdrant",
        "rag_pipeline": "not_initialized",
    }