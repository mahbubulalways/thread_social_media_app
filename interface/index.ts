export interface IUser {
  _id: string;
  email: string;
  phoneNumber: string;
  role: "user" | "admin";
  nameYourPhone?: string;
  isVerified: boolean;
  isDeleted: boolean;
  otp?: string;
  otpExpirity?: Date | null;
  createdAt: Date;
  updatedAt: Date;
  __v?: number;
}

// CONVERSATIONS

export type Sender = {
  _id: string;
  name?: string;
  profileImage?: string;
};

export type TMessage = {
  _id: string;
  conversationId: string;
  type: "text" | "image" | "voice" | "video" | "file" | "link";
  content: string;
  mediaUrl?: string;
  link?: string;
  duration?: number;
  seenBy: string[];
  removeFromEveryOne?: boolean;
  removeFromMe?: boolean;
  isDeleted?: boolean;
  createdAt: Date;
  updatedAt: Date;
  senderId: string;
};
