import { decodeToken } from "@/utils/decodeToken";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

type DecodedToken = {
  _id: string;
  email?: string;
  phoneNumber?: string;
  iat?: number;
  exp?: number;
};

interface AuthState {
  token: string | null;
  user: DecodedToken | null;
  loading: boolean;

  hydrate: () => Promise<void>;
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
  token: null,
  user: null,
  loading: true,
  hydrate: async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      if (!token) {
        set({ token: null, user: null, loading: false });
        return;
      }

      const user = decodeToken(token);

      set({
        token,
        user,
        loading: false,
      });
    } catch {
      set({
        token: null,
        user: null,
        loading: false,
      });
    }
  },

  // 🔥 LOGIN
  login: async (token) => {
    await AsyncStorage.setItem("token", token);

    const user = decodeToken(token);

    set({
      token,
      user,
    });
  },

  // 🔥 LOGOUT
  logout: async () => {
    await AsyncStorage.removeItem("token");

    set({
      token: null,
      user: null,
    });
  },
}));
