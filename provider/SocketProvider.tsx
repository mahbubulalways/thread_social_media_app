import { connectSocket, disconnectSocket } from "@/lib/socket";
import { useChatStore } from "@/store/chatStore";
import React, { useEffect } from "react";

type Props = {
  userId: string;
  children: React.ReactNode;
};

export const SocketProvider = ({ userId, children }: Props) => {
  const setSocket = useChatStore((s) => s.setSocket);

  useEffect(() => {
    if (!userId) return;

    const socket = connectSocket(userId);
    setSocket(socket);

    socket.emit("join_user", userId);

    return () => {
      socket.off("connect");
      disconnectSocket();
    };
  }, [userId, setSocket]);

  return <>{children}</>;
};
