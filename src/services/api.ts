import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

let controller: AbortController | null = null;

export function abortGeneration() {
  if (controller) {
    controller.abort();
    controller = null;
  }
}

export async function sendMessage(
  message: string,
): Promise<string> {
  const { data } = await api.post("/api/v1/chat", {
    message,
  });

  return data.response;
}

export async function streamMessage(
  message: string,
  onChunk: (chunk: string) => void,
): Promise<void> {
  controller = new AbortController();

  const response = await fetch(
    "http://127.0.0.1:8000/api/v1/stream",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
      }),
      signal: controller.signal,
    },
  );

  if (!response.ok) {
    throw new Error("Streaming request failed.");
  }

  if (!response.body) {
    throw new Error("ReadableStream not supported.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  try {
    while (true) {
      const { value, done } = await reader.read();

      if (done) break;

      onChunk(
        decoder.decode(value, {
          stream: true,
        }),
      );
    }
  } catch (err: any) {
    if (err.name !== "AbortError") {
      throw err;
    }
  } finally {
    controller = null;
  }
}