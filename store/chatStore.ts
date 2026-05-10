import { TMessage } from "@/interface";
import { create } from "zustand";

type ChatStore = {
  socket: any;

  currentConversationId: string | null;
  messages: TMessage[];

  onlineUsers: string[];

  setSocket: (socket: any) => void;

  joinRoom: (conversationId: string) => void;
  leaveRoom: () => void;

  sendMessage: (data: {
    text: string;
    receiverId: string;
    conversationId?: string;
  }) => void;

  addMessage: (msg: TMessage) => void;
  setMessages: (msgs: TMessage[]) => void;

  setOnlineUsers: (users: string[]) => void;
};

export const useChatStore = create<ChatStore>((set, get) => ({
  socket: null,

  currentConversationId: null,
  messages: [],

  onlineUsers: [],

  setSocket: (socket) => set({ socket }),

  // 🔥 Join room
  joinRoom: (conversationId) => {
    const socket = get().socket;
    if (!socket) return;

    socket.emit("join_room", { conversationId });

    set({
      currentConversationId: conversationId,
    });
  },

  // 🔥 Leave room
  leaveRoom: () => {
    const socket = get().socket;
    const conversationId = get().currentConversationId;

    if (socket && conversationId) {
      socket.emit("leave_room", { conversationId });
    }

    set({
      currentConversationId: null,
      messages: [],
    });
  },

  // 🔥 Send message
  sendMessage: ({ text, receiverId, conversationId }) => {
    const socket = get().socket;
    if (!socket) return;

    socket.emit("send_message", {
      text,
      receiverId,
      conversationId,
    });
  },

  // 🔥 Receive message
  addMessage: (msg) =>
    set((state) => ({
      messages: [...state.messages, msg],
    })),

  setMessages: (msgs) => set({ messages: msgs }),

  // 🔥 Online users
  setOnlineUsers: (users) => set({ onlineUsers: users }),
}));
