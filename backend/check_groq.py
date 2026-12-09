from groq import Groq

from app.core.config import settings


def main():
    if not settings.groq_api_key:
        raise ValueError(
            "GROQ_API_KEY is not configured."
        )

    client = Groq(
        api_key=settings.groq_api_key
    )

    models = client.models.list()

    print("\n" + "=" * 50)
    print("AVAILABLE GROQ MODELS")
    print("=" * 50)

    for model in models.data:
        print(model.id)

    print("=" * 50)


if __name__ == "__main__":
    main()