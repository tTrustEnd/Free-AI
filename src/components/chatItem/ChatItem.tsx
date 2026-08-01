interface ChatItemProps {
  chat: any;
  setActiveChat: (id: string) => void;
  togglePin: (id: string) => void;
  setNewChat: () => void;
  activeChatId?: string | null;
  onRename?: (newTitle: string) => void;
  onDelete?: () => void;
}

const ChatItem = ({
  chat,
  setActiveChat,
  togglePin,
  activeChatId,
  onRename,
  onDelete,
}: ChatItemProps) => {
  const isUser = chat.role === 'user';
  const isPinned = chat.pinned;
  const isActive = activeChatId === chat.id;

  const handleRename = () => {
    const newTitle = window.prompt('Enter new chat title:', chat.title);
    if (newTitle && onRename) {
      onRename(newTitle);
    }
  };

  return (
    <div
      className={`flex items-center py-2 border-b border-gray-200 dark:border-gray-700 ${
        isUser ? 'justify-end' : 'justify-start'
      } ${isActive ? 'bg-gray-100 dark:bg-gray-800' : ''}`}
      onClick={() => setActiveChat(chat.id)}
    >
      {/* Avatar */}
      <div className={`w-10 h-10 rounded-full ${isUser ? 'bg-blue-500' : 'bg-gray-300'}`}>
        <span className="text-xs font-semibold text-white">
          {chat.pinned ? 'C' : chat.title?.[0]}
        </span>
      </div>

      <div className={`ml-3 ${isUser ? 'ml-10' : 'ml-3'}`}>
        <div className="flex-1">
          <div className={isUser ? 'text-gray-800' : 'font-medium text-gray-700'}>
            {chat.content}
          </div>
          <span className="text-xs text-gray-500 mt-1">
            {new Date(chat.createdAt).toLocaleTimeString('vi-VN')}
          </span>
        </div>
      </div>

      {/* Interaction buttons */}
      <div className="mt-1 flex justify-between">
        {/* Pin/Unpin button */}
        <button
          title="Pin chat"
          onClick={(e) => {
            e.stopPropagation();
            togglePin(chat.id);
          }}
          className="text-gray-500 hover:text-gray-700"
        >
          {chat.pinned ? '📌' : '📌'}
        </button>

        <button
          className="ml-2 text-gray-500 hover:text-gray-700"
          onClick={(e) => {
            e.stopPropagation();
            handleRename();
          }}
          title="Rename"
          hidden={!onRename}
        >
          ✏️
        </button>
      </div>
    </div>
  );
};

export default ChatItem;