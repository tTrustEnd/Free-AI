import { useState, useRef } from 'react';
import { useChatStore } from '../../store/chatStore';
import { useAuthStore } from '../../store/authStore';
import type { Message } from '../../store/chatStore';

interface ComposerProps {
  placeholder?: string;
}

const Composer = ({ placeholder }: ComposerProps) => {
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isStopped, setIsStopped] = useState(false);
  const chatStore = useChatStore();
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const textarea = e.target;
    setInput(e.target.value);
    // Auto-resize
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  };

  const handleSend = async () => {
    if (!input.trim() || isSending) return;
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input,
      createdAt: new Date().toISOString(),
    };
    chatStore.addMessage(userMessage);
    setInput('');
    setIsSending(true);
    setIsStopped(false);

    try {
      const token = useAuthStore.getState().token;
      // Simulate sending request
      await new Promise(resolve => setTimeout(resolve, 500));
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: 'Hello! This is a placeholder response.',
        createdAt: new Date().toISOString(),
      };
      chatStore.addMessage(assistantMessage);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSending(false);
    }
  };

  const handleStop = () => {
    setIsStopped(true);
    // In a real implementation you could call chatService.stopGeneration(chatId, token);
  };

  return (
    <div className="border-t border-gray-200 p-4 flex items-center space-x-2">
      <textarea
        ref={messageInputRef}
        value={input}
        onChange={handleInputChange}
        placeholder={placeholder}
        className="flex-1 p-2 border rounded w-full"
        rows={3}
      />
      <button
        type="button"
        onClick={handleSend}
        disabled={isSending || !input.trim() || isStopped}
        className="flex-1 py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSending ? 'Sending...' : 'Send'}
      </button>
      <button
        type="button"
        onClick={handleStop}
        disabled={!isSending || isStopped}
        className="py-2 px-4 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSending ? 'Stop' : 'Stop'}
      </button>
    </div>
  );
};

export default Composer;