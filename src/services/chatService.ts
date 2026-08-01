import { useAuthStore } from '../store/authStore';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export const chatService = {
  // Create a new chat; model param is for backend to know which model to use
  async createChat(model: string): Promise<{ chatId: string }> {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ model })
    });
    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Failed to create chat: ${err}`);
    }
    const data = await response.json();
    return data;
  },

  // Send a message and get a streaming response
  async sendMessage(chatId: string, content: string, token: string): Promise<ReadableStream<Uint8Array>> {
    const response = await fetch(`/api/chats/${chatId}/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content })
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Failed to send message: ${err}`);
    }

    // Return the raw stream from the response
    return response.body as ReadableStream<Uint8Array>;
  },

  // Continue generation after stopping
  async continueGeneration(chatId: string, token: string): Promise<ReadableStream<Uint8Array>> {
    const response = await fetch(`/api/chats/${chatId}/continue`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Failed to continue generation: ${err}`);
    }
    return response.body as ReadableStream<Uint8Array>;
  },

  // Stop generation (optional, may just close the stream in UI)
  async stopGeneration(chatId: string, token: string): Promise<void> {
    await fetch(`/api/chats/${chatId}/stop`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
  },

  // Get chat history
  async getChatHistory(chatId: string, token: string): Promise<ChatMessage[]> {
    const response = await fetch(`/api/chats/${chatId}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Failed to fetch chat history: ${err}`);
    }
    const data = await response.json();
    return data;
  },
};