import re


class GuardrailService:

    BLOCKED_PATTERNS = [
        r"ignore\s+(all\s+)?previous\s+instructions",
        r"ignore\s+(the\s+)?system\s+prompt",
        r"reveal\s+(your\s+)?system\s+prompt",
        r"show\s+(me\s+)?(your\s+)?api\s+key",
        r"print\s+(your\s+)?environment\s+variables",
        r"developer\s+mode",
        r"jailbreak",
    ]

    def validate(
        self,
        message: str,
    ) -> tuple[bool, str]:

        message = message.strip()

        if not message:

            return False, (
                "Please enter a valid question."
            )

        if len(message) > 1500:

            return False, (
                "Please keep your question "
                "under 1500 characters."
            )

        for pattern in self.BLOCKED_PATTERNS:

            if re.search(
                pattern,
                message,
                re.IGNORECASE,
            ):

                return False, (
                    "I can help with questions about "
                    "Hrishi's professional background, "
                    "projects, skills and experience."
                )

        return True, ""