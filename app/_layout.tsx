import Providers from "@/provider/Providers";
import { useAuth } from "@/store/auth";
import { Stack } from "expo-router";
import { useEffect } from "react";
import "../global.css";

export default function RootLayout() {
  return (
    <Providers>
      <RootNavigator />
    </Providers>
  );
}

function RootNavigator() {
  const hydrate = useAuth((s) => s.hydrate);
  const loading = useAuth((s) => s.loading);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (loading) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(public)" />
      <Stack.Screen name="(private)" />
    </Stack>
  );
}
