import React, { useState } from 'react';
import { useSidebarStore } from '../../store/sidebarStore';
import ChatItem from '../chatItem/ChatItem';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const {
    chats,
    activeChatId,
    setActiveChat,
    togglePin,
    setNewChat,
  } = useSidebarStore();

  return (
    <nav className={`fixed inset-y-0 left-0 w-64 bg-white dark:bg-gray-800 shadow-md p-4 transition-transform duration-300 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      {/* Logo */}
      <div className="text-center py-4">
        <img src="/logo.svg" alt="Logo" className="h-8 w-auto" />
      </div>

      {/* New Chat */}
      <button
        className="w-full py-2 text-sm font-semibold text-gray-700 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
        onClick={() => setIsOpen(true)}
      >
        New Chat
      </button>

      {/* Search */}
      <div className="mt-4">
        <input
          type="text"
          placeholder="Search"
          className="w-full py-1 px-2 border rounded"
        />
      </div>

      {/* Chat list */}
      <div className="mt-4">
        {chats.map((chat) => (
          <ChatItem
            key={chat.id}
            chat={chat}
            activeChatId={activeChatId}
            setActiveChat={setActiveChat}
            togglePin={togglePin}
            setNewChat={setNewChat}
          />
        ))}
      </div>

      {/* User menu */}
      <div className="mt-6">
        <button className="w-full py-2 text-sm text-gray-700 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">
          John Doe
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;