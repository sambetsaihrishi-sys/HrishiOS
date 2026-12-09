from app.rag.ingestion import IngestionPipeline


def main():
    pipeline = IngestionPipeline()

    result = pipeline.ingest()

    output_path = pipeline.save_chunks(result)

    print("\n" + "=" * 50)
    print("HRISHIOS KNOWLEDGE BASE INGESTION")
    print("=" * 50)

    print(f"Status: {result.status}")
    print(f"Documents: {result.documents_processed}")
    print(f"Pages: {result.pages_processed}")
    print(f"Chunks: {result.chunks_created}")

    print("\nDetected sections:")

    for section in result.sections_detected:
        print(f"  - {section}")

    print(f"\nKnowledge base: {output_path}")
    print("=" * 50)


if __name__ == "__main__":
    main()