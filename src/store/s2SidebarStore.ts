import create from 'zustand';
import { persist } from 'zustand/middleware';

interface ChatPreview {
  id: string;
  title: string;
  timestamp: string;
  pinned: boolean;
}

interface SidebarState {
  chats: ChatPreview[];
  activeChatId: string | null;
  searchTerm: string;
  timeFilter: 'today' | 'week' | 'month' | 'all';
  setChats: (chats: ChatPreview[]) => void;
  setActiveChat: (chatId: string) => void;
  setSearchTerm: (term: string) => void;
  setTimeFilter: (filter: 'today' | 'week' | 'month' | 'all') => void;
  togglePin: (chatId: string) => void;
  setNewChat: () => void;
}

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set, get) => ({
      chats: [],
      activeChatId: null,
      searchTerm: '',
      timeFilter: 'all',
      setChats: (chats) => set({ chats }),
      setActiveChat: (chatId) => set({ activeChatId: chatId }),
      setSearchTerm: (term) => set({ searchTerm: term }),
      setTimeFilter: (filter) => set({ timeFilter: filter }),
      togglePin: (chatId) => set((state) => {
        const newChats = state.chats.map((c) =>
          c.id === chatId ? { ...c, pinned: !c.pinned } : c
        );
        return { chats: newChats };
      }),
      setNewChat: () => {
        // Placeholder: add a new chat with default data
        const newChat: ChatPreview = {
          id: crypto.randomUUID(),
          title: `Chat ${get().chats.length + 1}`,
          timestamp: new Date().toISOString(),
          pinned: false,
        };
        set({ chats: [...get().chats, newChat] });
      },
    }),
    {
      name: 'sidebar-storage',
    }
  )
);