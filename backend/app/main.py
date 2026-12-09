from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware

from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from app.api.routes.health import router as health_router
from app.api.routes.chat import router as chat_router

from app.core.config import settings
from app.core.logger import logger
from app.core.rate_limiter import limiter

from app.rag.vector_store import get_vector_store


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info(
        "Starting %s",
        settings.app_name,
    )

    logger.info(
        "Environment: %s",
        settings.app_env,
    )

    try:
        yield

    finally:
        if get_vector_store.cache_info().currsize:
            get_vector_store().close()
            get_vector_store.cache_clear()

        logger.info(
            "HrishiOS backend stopped."
        )


app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description=(
        "AI portfolio assistant powered by "
        "Gemini, Qdrant and Groq."
    ),
    lifespan=lifespan,
    docs_url=(
        "/docs"
        if settings.app_env == "development"
        else None
    ),
    redoc_url=(
        "/redoc"
        if settings.app_env == "development"
        else None
    ),
    openapi_url=(
        "/openapi.json"
        if settings.app_env == "development"
        else None
    ),
)


# Rate limiting

app.state.limiter = limiter

app.add_exception_handler(
    RateLimitExceeded,
    _rate_limit_exceeded_handler,
)


# CORS

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.frontend_url,
    ],
    allow_credentials=False,
    allow_methods=[
        "GET",
        "POST",
        "DELETE",
    ],
    allow_headers=[
        "Content-Type",
        "Authorization",
    ],
)


# Host validation for local development

if settings.app_env == "development":
    app.add_middleware(
        TrustedHostMiddleware,
        allowed_hosts=[
            "localhost",
            "127.0.0.1",
            "testserver",
        ],
    )


# Routes

app.include_router(
    health_router,
    prefix="/api/v1",
)

app.include_router(
    chat_router,
    prefix="/api/v1",
)


@app.get("/", tags=["Root"])
async def root():
    return {
        "application": settings.app_name,
        "version": settings.app_version,
        "status": "online",
        "health": "/api/v1/health/",
    }