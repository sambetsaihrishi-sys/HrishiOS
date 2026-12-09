from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):

    # ==========================================
    # Application Configuration
    # ==========================================

    app_name: str = "HrishiOS AI Assistant"
    app_version: str = "1.0.0"
    app_env: str = "development"

    host: str = "127.0.0.1"
    port: int = 8000

    # ==========================================
    # Frontend Configuration
    # ==========================================

    frontend_url: str = "http://localhost:3000"

    # ==========================================
    # Groq LLM Configuration
    # ==========================================

    groq_api_key: str = ""
    groq_model: str = ""

    # ==========================================
    # Gemini Embedding Configuration
    # ==========================================

    gemini_api_key: str = ""

    embedding_model: str = "gemini-embedding-001"
    embedding_dimension: int = 768

    # ==========================================
    # Qdrant Vector Database Configuration
    # ==========================================

    qdrant_path: str = "./data/vector_store"
    qdrant_collection: str = "hrishios_knowledge"

    # ==========================================
    # Document Processing Configuration
    # ==========================================

    chunk_size: int = 700
    chunk_overlap: int = 100

    # ==========================================
    # Semantic Retrieval Configuration
    # ==========================================

    retrieval_top_k: int = 5

    # ==========================================
    # Environment Configuration
    # ==========================================

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )


# ==============================================
# Cached Settings Instance
# ==============================================

@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()


settings = get_settings()