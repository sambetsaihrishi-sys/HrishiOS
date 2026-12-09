from collections import OrderedDict, deque
from threading import RLock
from functools import lru_cache


class ConversationMemory:

    def __init__(
        self,
        max_messages: int = 10,
        max_sessions: int = 200,
    ):

        self.max_messages = max_messages
        self.max_sessions = max_sessions

        self.sessions = OrderedDict()
        self.lock = RLock()

    def get_history(
        self,
        session_id: str,
    ) -> list[dict]:

        with self.lock:

            history = self.sessions.get(
                session_id
            )

            if history is None:
                return []

            self.sessions.move_to_end(
                session_id
            )

            return [
                dict(message)
                for message in history
            ]

    def add_message(
        self,
        session_id: str,
        role: str,
        content: str,
    ) -> None:

        with self.lock:

            if session_id not in self.sessions:

                if len(self.sessions) >= self.max_sessions:

                    self.sessions.popitem(
                        last=False
                    )

                self.sessions[session_id] = deque(
                    maxlen=self.max_messages
                )

            self.sessions[session_id].append(
                {
                    "role": role,
                    "content": content,
                }
            )

            self.sessions.move_to_end(
                session_id
            )

    def clear_session(
        self,
        session_id: str,
    ) -> None:

        with self.lock:

            self.sessions.pop(
                session_id,
                None,
            )


@lru_cache(maxsize=1)
def get_memory_service() -> ConversationMemory:

    return ConversationMemory()