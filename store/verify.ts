import { create } from "zustand";

interface EmailStore {
  email: string;
  setEmailStore: (email: string) => void;
  clearEmail: () => void;
}

export const useEmailStore = create<EmailStore>((set) => ({
  email: "",

  setEmailStore: (email) => set({ email }),

  clearEmail: () => set({ email: "" }),
}));
