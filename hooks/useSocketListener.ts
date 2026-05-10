import { TMessage } from "@/interface";
import { useChatStore } from "@/store/chatStore";
import { useEffect } from "react";

export const useSocketListener = () => {
  const { socket, addMessage, setOnlineUsers } = useChatStore();

  useEffect(() => {
    if (!socket) return;

    const handleMessage = (msg: TMessage) => {
      addMessage(msg);
    };
    const handleOnline = (users: any) => setOnlineUsers(users);

    socket.on("receive_message", handleMessage);
    socket.on("online_users", handleOnline);

    return () => {
      socket.off("receive_message", handleMessage);
      socket.off("online_users", handleOnline);
    };
  }, [addMessage, setOnlineUsers, socket]);
};
