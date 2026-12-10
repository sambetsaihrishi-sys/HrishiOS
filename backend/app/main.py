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


# ======================================================
# APPLICATION LIFESPAN
# ======================================================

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

    logger.info(
        "Configured frontend URL: %s",
        settings.frontend_url,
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


# ======================================================
# FASTAPI APPLICATION
# ======================================================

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


# ======================================================
# API RATE LIMITING
# ======================================================

app.state.limiter = limiter

app.add_exception_handler(
    RateLimitExceeded,
    _rate_limit_exceeded_handler,
)


# ======================================================
# HOST VALIDATION
# ======================================================

if settings.app_env == "development":
    app.add_middleware(
        TrustedHostMiddleware,
        allowed_hosts=[
            "localhost",
            "127.0.0.1",
            "testserver",
        ],
    )


# ======================================================
# CORS CONFIGURATION
# ======================================================

allowed_origins = [
    "https://hrishi-os-plum.vercel.app",
    settings.frontend_url.strip().rstrip("/"),
]

# Allow local frontend connections during development.

if settings.app_env == "development":
    allowed_origins.extend([
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ])

# Remove duplicate and empty origins.

allowed_origins = sorted({
    origin
    for origin in allowed_origins
    if origin
})

logger.info(
    "Allowed CORS origins: %s",
    allowed_origins,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=[
        "GET",
        "POST",
        "DELETE",
        "OPTIONS",
        "HEAD",
    ],
    allow_headers=[
        "Content-Type",
        "Authorization",
    ],
    max_age=3600,
)


# ======================================================
# API ROUTES
# ======================================================

app.include_router(
    health_router,
    prefix="/api/v1",
)

app.include_router(
    chat_router,
    prefix="/api/v1",
)


# ======================================================
# ROOT ENDPOINT
# ======================================================

@app.get("/", tags=["Root"])
@app.head("/", include_in_schema=False)
async def root():
    return {
        "application": settings.app_name,
        "version": settings.app_version,
        "status": "online",
        "environment": settings.app_env,
        "health": "/api/v1/health/",
    }