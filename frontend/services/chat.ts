import type { ChatResponse } from "@/types/chat";

const API_URL = (
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export async function sendChatMessage(
  message: string,
  sessionId: string,
  signal?: AbortSignal
): Promise<ChatResponse> {
  const response = await fetch(
    `${API_URL}/api/v1/chat/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        session_id: sessionId,
      }),
      signal,
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      "The AI assistant is temporarily unavailable."
    );
  }

  return response.json();
}

export async function clearChatSession(
  sessionId: string
): Promise<void> {
  const response = await fetch(
    `${API_URL}/api/v1/chat/session/${encodeURIComponent(
      sessionId
    )}`,
    {
      method: "DELETE",
      signal: AbortSignal.timeout(10000),
    }
  );

  if (!response.ok) {
    throw new Error(
      "Unable to clear the conversation."
    );
  }
}