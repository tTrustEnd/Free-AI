import { useAuthStore } from '../../store/authStore';

interface ChatItemProps {
  chat: any;
  setActiveChat: (id: string) => void;
  togglePin: (id: string) => void;
  setNewChat: () => void;
  onRename?: (newTitle: string) => void;
  onDelete?: () => void;
}

const ChatItem = ({
  chat,
  setActiveChat,
  togglePin,
  setNewChat,
  onRename,
  onDelete,
}: ChatItemProps) => {
  const { user } = useAuthStore();
  const isUser = chat.role === 'user';

  const handleSelect = () => setActiveChat(chat.id);
  const handlePin = () => togglePin(chat.id);
  const handleRename = () => {
    if (onRename) {
      const newTitle = prompt('Enter new chat title');
      if (newTitle !== null) {
        onRename(newTitle);
      }
    }
  };
  const handleDelete = () => {
    if (onDelete) {
      const confirmed = window.confirm('Are you sure you want to delete this chat?');
      if (confirmed) {
        onDelete();
      }
    }
  };

  return (
    <div className="flex items-center py-1 border-b border-gray-200 dark:border-gray-700">
      {/* Avatar */}
      <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
        <span className="text-sm font-semibold">{chat.title[0]}</span>
      </div>
      <div className="flex-1 pl-3">
        <div className="flex-1">{chat.title}</div>
        <span className="text-xs text-gray-500">{chat.timestamp}</span>
        <button
          className="ml-2 text-gray-500 hover:text-gray-700"
          onClick={handlePin}
        >
          {chat.pinned ? '📌' : '📌'}
        </button>
        <button
          className="ml-2 text-gray-500 hover:text-gray-700"
          onClick={handleSelect}
          title="Open"
        >
          {'>'}
        </button>
      </div>
    </div>
  );
};

export default ChatItem;