import { useEffect } from "react";
import { getContactNameByPhone, refreshContacts } from "./contracts.service";
// 🔹 Participant (other user)
export interface TParticipant {
  _id: string;
  phoneNumber: string;
  profileImage: string;
}

// 🔹 Last Message
export interface TLastMessage {
  text: string;
  senderId: string;
  createdAt: string; // use Date if you prefer
  type?: "text" | "image" | "video";
}

// 🔹 Conversation (chat list item)
export interface TConversation {
  _id: string;
  type: "single" | "group";
  name: string;
  image: string;
  adminId: string | null;
  createdAt: string;
  updatedAt: string;
  lastMessage: TLastMessage | null;
  participant: TParticipant | null;
}

// 🔹 Full API Response
export type TChatListResponse = TConversation[];
export const useFormatChatListData = (data: TChatListResponse) => {
  useEffect(() => {
    refreshContacts();
  }, []);
  const result = data?.map((d: TConversation) => {
    if (d?.type === "single")
      return {
        ...d,
        name: getContactNameByPhone(d?.participant?.phoneNumber as string),
      };
  });
  return result;
};
