export interface SourceCitation {
  id: number;
  source: string;
  section: string;
  page_number: number;
  similarity_score: number;
}

export interface TokenUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

export interface ChatResponse {
  session_id: string;
  answer: string;
  sources: SourceCitation[];
  model: string;
  latency_ms: number;
  usage: TokenUsage;
  status: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: SourceCitation[];
  latency?: number;
  model?: string;
  error?: boolean;
}