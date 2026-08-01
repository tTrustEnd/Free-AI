import { useChatStore } from '../../store/chatStore';
import MessageBubble from './MessageBubble';
import { useEffect, useRef } from 'react';

const MessageList = () => {
  const { messages } = useChatStore();
  const listRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change and user is at the bottom
  useEffect(() => {
    const element = listRef.current;
    if (element) {
      element.scrollTop = element.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
    </div>
  );
};

export default MessageList;