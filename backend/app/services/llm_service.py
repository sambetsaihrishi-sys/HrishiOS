from functools import lru_cache

from groq import Groq

from app.core.config import settings
from app.core.logger import logger
from app.models.chat import TokenUsage


class LLMService:

    def __init__(self):

        if not settings.groq_api_key:
            raise ValueError(
                "GROQ_API_KEY is not configured."
            )

        if not settings.groq_model:
            raise ValueError(
                "GROQ_MODEL is not configured."
            )

        self.model = settings.groq_model

        self.client = Groq(
            api_key=settings.groq_api_key,
            timeout=30.0,
            max_retries=2,
        )

        logger.info(
            "Groq LLM initialized: %s",
            self.model,
        )

    def generate(
        self,
        messages: list[dict],
    ) -> dict:

        response = self.client.chat.completions.create(
            model=self.model,
            messages=messages,
            temperature=0.2,
        )

        answer = (
            response.choices[0].message.content
            or ""
        ).strip()

        if not answer:
            raise ValueError(
                "The LLM returned an empty response."
            )

        usage = response.usage

        token_usage = TokenUsage(
            prompt_tokens=(
                usage.prompt_tokens
                if usage else 0
            ),
            completion_tokens=(
                usage.completion_tokens
                if usage else 0
            ),
            total_tokens=(
                usage.total_tokens
                if usage else 0
            ),
        )

        logger.info(
            "LLM response generated | Tokens: %s",
            token_usage.total_tokens,
        )

        return {
            "answer": answer,
            "model": self.model,
            "usage": token_usage,
        }


@lru_cache(maxsize=1)
def get_llm_service() -> LLMService:

    return LLMService()