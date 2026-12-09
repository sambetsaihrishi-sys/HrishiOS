import re
import time

from functools import lru_cache

from app.core.logger import logger

from app.models.chat import (
    ChatResponse,
    SourceCitation,
    TokenUsage,
)

from app.rag.retriever import SemanticRetriever

from app.rag.prompts import (
    SYSTEM_PROMPT,
    build_user_prompt,
)

from app.services.llm_service import (
    get_llm_service,
)

from app.services.memory_service import (
    get_memory_service,
)

from app.services.guardrails import (
    GuardrailService,
)

from app.rag.privacy_filter import PrivacyFilter


class RAGPipeline:

    def __init__(self):

        self.retriever = SemanticRetriever()

        self.llm = get_llm_service()

        self.memory = get_memory_service()

        self.guardrails = GuardrailService()

        self.privacy_filter = PrivacyFilter()

    def generate_answer(
        self,
        message: str,
        session_id: str,
    ) -> ChatResponse:

        start_time = time.perf_counter()

        allowed, reason = (
            self.guardrails.validate(message)
        )

        if not allowed:

            return ChatResponse(
                session_id=session_id,
                answer=reason,
                sources=[],
                model=self.llm.model,
                latency_ms=round(
                    (
                        time.perf_counter()
                        - start_time
                    ) * 1000,
                    2,
                ),
                usage=TokenUsage(),
                status="blocked",
            )

        message = self.privacy_filter.sanitize(
            message
        )

        history = self.memory.get_history(
            session_id
        )

        previous_questions = [
            item["content"]
            for item in history
            if item["role"] == "user"
        ]

        retrieval_query = "\n".join(
            previous_questions[-1:] + [message]
        )

        documents = self.retriever.retrieve(
            query=retrieval_query,
        )

        if not documents:

            return ChatResponse(
                session_id=session_id,
                answer=(
                    "I could not find relevant information "
                    "in the professional knowledge base."
                ),
                sources=[],
                model=self.llm.model,
                latency_ms=round(
                    (
                        time.perf_counter()
                        - start_time
                    ) * 1000,
                    2,
                ),
                usage=TokenUsage(),
                status="no_context",
            )

        context = self.retriever.build_context(
            documents
        )

        messages = [
            {
                "role": "system",
                "content": SYSTEM_PROMPT,
            },
            *history,
            {
                "role": "user",
                "content": build_user_prompt(
                    question=message,
                    context=context,
                ),
            },
        ]

        result = self.llm.generate(
            messages=messages
        )

        answer = self.privacy_filter.sanitize(
            result["answer"]
        )

        cited_ids = {
            int(source_id)
            for source_id in re.findall(
                r"\[Source\s+(\d+)\]",
                answer,
                flags=re.IGNORECASE,
            )
        }

        valid_ids = set(
            range(1, len(documents) + 1)
        )

        if cited_ids - valid_ids:

            logger.warning(
                "LLM generated invalid source references"
            )

            answer = re.sub(
                r"\[Source\s+(\d+)\]",
                lambda match: (
                    match.group(0)
                    if int(match.group(1)) in valid_ids
                    else ""
                ),
                answer,
                flags=re.IGNORECASE,
            ).strip()

        sources = []

        for index, document in enumerate(
            documents,
            start=1,
        ):

            if index not in cited_ids:
                continue

            sources.append(
                SourceCitation(
                    id=index,
                    source=document["source"],
                    section=document["section"],
                    page_number=document["page_number"],
                    similarity_score=round(
                        document["score"],
                        4,
                    ),
                )
            )

        self.memory.add_message(
            session_id=session_id,
            role="user",
            content=message,
        )

        self.memory.add_message(
            session_id=session_id,
            role="assistant",
            content=answer,
        )

        latency = round(
            (
                time.perf_counter()
                - start_time
            ) * 1000,
            2,
        )

        logger.info(
            "RAG response generated | Latency: %s ms",
            latency,
        )

        return ChatResponse(
            session_id=session_id,
            answer=answer,
            sources=sources,
            model=result["model"],
            latency_ms=latency,
            usage=result["usage"],
            status="success",
        )


@lru_cache(maxsize=1)
def get_rag_pipeline() -> RAGPipeline:

    return RAGPipeline()