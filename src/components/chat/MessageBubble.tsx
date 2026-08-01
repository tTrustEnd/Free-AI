import { Message } from '../../store/chatStore';

const MessageBubble = ({ message }: { message: Message }) => {
  const isUser = message.role === 'user';
  return (
    <div className={`flex items-start mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`w-10 h-10 rounded-full ${isUser ? 'bg-blue-500' : 'bg-gray-300'}`} />
      <div className={`p-2 rounded ${isUser ? 'bg-gray-800 text-white' : 'bg-white border-gray-200 max-w-[60%]'}`}>
        {message.content}
      </div>
    </div>
  );
};

export default MessageBubble;