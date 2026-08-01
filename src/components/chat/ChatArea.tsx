import { useChatStore } from '../../store/chatStore';
import { useEffect, useRef, useState } from 'react';
import MessageList from './MessageList';
import Composer from './Composer';

export default function ChatArea() {
  const { messages, loading, error } = useChatStore();
  const messagesRef = useRef<HTMLDivElement>(null);
  const [selectedModel, setSelectedModel] = useState('gpt-4');

  // Auto-scroll to bottom when messages change and user is at the bottom
  useEffect(() => {
    const element = messagesRef.current;
    if (!element) return;
    const scrollHeight = element.scrollHeight;
    const scrollTop = element.scrollTop;
    const clientHeight = element.clientHeight;
    if (scrollTop + clientHeight >= scrollHeight - 100) {
      element.scrollTo({ top: scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 p-4 flex justify-between items-center">
        <h3 className="text-lg font-semibold">Model: {selectedModel}</h3>
        <select
          value={selectedModel}
          onChange={(e) => setSelectedModel(e.target.value)}
          className="px-2 py-1 border rounded"
        >
          <option value="gpt-4">GPT-4</option>
          <option value="claude">Claude</option>
          <option value="gemini">Gemini</option>
        </select>
      </header>

      <MessageList />

      {loading && <p className="text-center py-2 text-gray-500">Loading...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}

      <div className="p-4 border-t border-gray-200 flex items-center space-x-2">
        <Composer placeholder="Compose a message..." />
      </div>
    </div>
  );
}