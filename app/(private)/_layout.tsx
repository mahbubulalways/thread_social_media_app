import { useSocketListener } from "@/hooks/useSocketListener";
import { SocketProvider } from "@/provider/SocketProvider";
import { useAuth } from "@/store/auth";
import { decodeToken } from "@/utils/decodeToken";
import { Redirect, Slot } from "expo-router";
import { useMemo } from "react";

function PrivateInner() {
  useSocketListener();
  return <Slot />;
}

export default function PrivateLayout() {
  const token = useAuth((s) => s.token);

  const user = useMemo(() => {
    if (!token) return null;
    return decodeToken(token);
  }, [token]);

  if (!token || !user?._id) {
    return <Redirect href="/(public)/onboarding" />;
  }

  return (
    <SocketProvider userId={user._id}>
      <PrivateInner />
    </SocketProvider>
  );
}
