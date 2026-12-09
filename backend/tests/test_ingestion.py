from app.rag.chunker import DocumentChunker
from app.rag.privacy_filter import PrivacyFilter
from app.rag.text_processor import TextProcessor


def test_email_redaction():
    privacy_filter = PrivacyFilter()

    result = privacy_filter.sanitize(
        "Contact: developer@example.com"
    )

    assert "developer@example.com" not in result
    assert "[EMAIL REDACTED]" in result


def test_phone_redaction():
    privacy_filter = PrivacyFilter()

    result = privacy_filter.sanitize(
        "Phone: +91 9876543210"
    )

    assert "9876543210" not in result
    assert "[PHONE REDACTED]" in result


def test_section_extraction():
    processor = TextProcessor()

    text = (
        "EDUCATION\n"
        "Loyola Academy\n"
        "PROJECTS\n"
        "IncidentPilot AI"
    )

    sections = processor.extract_sections(text)

    assert len(sections) == 2
    assert sections[0]["section"] == "Education"
    assert sections[1]["section"] == "Projects"


def test_chunk_creation():
    chunker = DocumentChunker(
        chunk_size=100,
        chunk_overlap=20,
    )

    chunks = chunker.split_text(
        "Artificial intelligence engineering. " * 30
    )

    assert len(chunks) > 1

    assert all(
        len(chunk) <= 100
        for chunk in chunks
    )


def test_empty_document():
    chunker = DocumentChunker()

    assert chunker.split_text("") == []


def test_deterministic_chunk_ids():
    chunker = DocumentChunker()

    arguments = {
        "source": "resume.pdf",
        "page_number": 1,
        "section": "Education",
        "content": "Computer Science and AI",
    }

    first = chunker.create_chunks(**arguments)
    second = chunker.create_chunks(**arguments)

    assert first[0].id == second[0].id