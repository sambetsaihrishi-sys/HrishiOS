import re


class PrivacyFilter:

    EMAIL_PATTERN = re.compile(
        r"\b[A-Za-z0-9._%+-]+"
        r"@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b"
    )

    PHONE_PATTERN = re.compile(
        r"(?<!\w)"
        r"(?:\+91[\s-]?)?"
        r"[6-9]\d{4}[\s-]?\d{5}"
        r"(?!\w)"
    )

    AADHAAR_PATTERN = re.compile(
        r"\b\d{4}[\s-]\d{4}[\s-]\d{4}\b"
    )

    PAN_PATTERN = re.compile(
        r"\b[A-Z]{5}\d{4}[A-Z]\b"
    )

    def sanitize(self, text: str) -> str:

        text = self.EMAIL_PATTERN.sub(
            "[EMAIL REDACTED]",
            text,
        )

        text = self.PHONE_PATTERN.sub(
            "[PHONE REDACTED]",
            text,
        )

        text = self.AADHAAR_PATTERN.sub(
            "[IDENTIFIER REDACTED]",
            text,
        )

        text = self.PAN_PATTERN.sub(
            "[IDENTIFIER REDACTED]",
            text,
        )

        return text