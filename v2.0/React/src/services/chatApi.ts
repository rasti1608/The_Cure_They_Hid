// Chat API Service
// Connects to the backend AI Health Knowledge Assistant

export type ResponseType = 'brief' | 'detailed' | 'comprehensive';

export interface ChatSource {
  type: 'video' | 'book' | 'site';
  title: string;
  url?: string;
  timestamp?: string;
  chapter?: string;
}

export interface ChatRequest {
  message: string;
  language: string;
  response_type: ResponseType;
}

export interface ChatResponse {
  response: string;
  sources: ChatSource[];
  tokens_used: number;
}

export interface ChatError {
  error: string;
  detail?: string;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8002';

export async function sendChatMessage(
  message: string,
  language: string,
  responseType: ResponseType = 'detailed'
): Promise<ChatResponse> {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      language,
      response_type: responseType,
    } as ChatRequest),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      (errorData as ChatError).error ||
      (errorData as ChatError).detail ||
      `Failed to get response (${response.status})`
    );
  }

  return response.json();
}
