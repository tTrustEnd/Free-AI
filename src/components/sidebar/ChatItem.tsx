import type { ChatPreview } from '../../store/sidebarStore';

interface Props {
  chat: ChatPreview;
  setActiveChat: (chatId: string) => void;
  togglePin: (chatId: string) => void;
  setNewChat: () => void;
  onRename?: (newTitle: string) => void;
  onDelete?: () => void;
}

const ChatItem = ({ chat, setActiveChat, togglePin, setNewChat, onRename, onDelete }: Props) => {
  const handleSelect = () => setActiveChat(chat.id);
  const handlePin = () => togglePin(chat.id);
  const handleRename = () => {
    if (onRename) {
      const input = prompt('Enter new title for chat');
      if (input !== null) {
        setActiveChat(chat.id); // setActiveChat not for rename, but just for demo
        onRename(chat.title);
      }
    }
  };
  const handleDelete = () => {
    onDelete?.();
  };

  return (
    <div className="flex items-center py-1 border-b border-gray-200">
      <div className="flex-1">
        <div className="flex-1">{chat.title}</div>
        <span className="text-sm text-gray-500">{chat.timestamp}</span>
      </div>
      <button
        className="ml-2 text-gray-500 hover:text-gray-500"
        onClick={handlePin}
        aria-label="Pin/unpin chat"
      >
        {chat.pinned ? '📌' : '📌'}
      </button>
      <button
        className="ml-2 text-gray-500 hover:text-gray-500"
        onClick={handleRename}
        title="Rename"
      >
        ✏️
      </button>
      <button
        className="ml-2 text-gray-500 hover:text-gray-500"
        onClick={handleDelete}
        aria-label="Delete chat"
      >
        <i className="🗑️" />
      </button>
    </div>
  );
};

export default ChatItem;