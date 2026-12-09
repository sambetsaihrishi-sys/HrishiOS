from app.rag.embeddings import get_embedding_service


def main():
    service = get_embedding_service()

    vector = service.embed_text(
        "Artificial intelligence and software engineering"
    )

    print("\nEmbedding generated successfully")
    print(f"Dimensions: {len(vector)}")
    print(f"Sample values: {vector[:5]}")


if __name__ == "__main__":
    main()