import re
import unicodedata


class TextProcessor:

    SECTION_HEADINGS = {
        "PROFESSIONAL SUMMARY": "Professional Summary",
        "TECHNICAL SKILLS": "Technical Skills",
        "EXPERIENCE": "Experience",
        "PROJECTS": "Projects",
        "EDUCATION": "Education",
        "CERTIFICATIONS": "Certifications",
    }

    def clean(self, text: str) -> str:

        text = unicodedata.normalize(
            "NFKC",
            text,
        )

        text = text.replace("\r\n", "\n")
        text = text.replace("\r", "\n")

        text = text.replace("\u200b", "")
        text = text.replace("\ufeff", "")
        text = text.replace("\u00ad", "")

        text = re.sub(
            r"[ \t]+",
            " ",
            text,
        )

        text = re.sub(
            r"\n{3,}",
            "\n\n",
            text,
        )

        lines = [
            line.strip()
            for line in text.splitlines()
        ]

        return "\n".join(lines).strip()

    def extract_sections(
        self,
        text: str,
    ) -> list[dict[str, str]]:

        sections: list[dict[str, str]] = []

        current_section = "General"

        current_lines: list[str] = []

        for line in text.splitlines():

            normalized = line.strip().upper().rstrip(":")

            if normalized in self.SECTION_HEADINGS:

                if current_lines:

                    content = "\n".join(
                        current_lines
                    ).strip()

                    if content:

                        sections.append(
                            {
                                "section": current_section,
                                "content": content,
                            }
                        )

                current_section = (
                    self.SECTION_HEADINGS[normalized]
                )

                current_lines = []

            else:

                current_lines.append(line)

        if current_lines:

            content = "\n".join(
                current_lines
            ).strip()

            if content:

                sections.append(
                    {
                        "section": current_section,
                        "content": content,
                    }
                )

        return sections