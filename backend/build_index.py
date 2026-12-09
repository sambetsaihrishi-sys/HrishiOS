import argparse
import json

from app.rag.indexer import KnowledgeIndexer
from app.rag.vector_store import get_vector_store


def main():
    parser = argparse.ArgumentParser(
        description="Build HrishiOS vector knowledge base."
    )

    parser.add_argument(
        "--rebuild",
        action="store_true",
        help="Replace the existing knowledge collection.",
    )

    args = parser.parse_args()

    try:
        indexer = KnowledgeIndexer()

        result = indexer.build_index(
            rebuild=args.rebuild
        )

        print("\n" + "=" * 55)
        print("HRISHIOS VECTOR KNOWLEDGE BASE")
        print("=" * 55)

        print(
            json.dumps(
                result,
                indent=4,
            )
        )

        print("=" * 55)

    finally:
        if get_vector_store.cache_info().currsize:
            get_vector_store().close()
            get_vector_store.cache_clear()


if __name__ == "__main__":
    main()