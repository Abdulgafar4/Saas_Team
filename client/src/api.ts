const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export async function chatWithAgent(
  agentKey: string,
  messages: { role: string; content: string }[],
  context?: string
): Promise<string> {
  const res = await fetch(`${BASE}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ agentKey, messages: messages.slice(-20), context })
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(body || `API error: ${res.status}`);
  }

  const data = await res.json();
  return data.reply || 'No response.';
}

export async function broadcastToAll(
  message: string,
  context?: string,
  agentKeys?: string[]
): Promise<{ key: string; reply?: string; error?: string }[]> {
  const res = await fetch(`${BASE}/api/broadcast`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, context, agentKeys })
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(body || `Broadcast error: ${res.status}`);
  }

  const data = await res.json();
  return data.responses;
}
