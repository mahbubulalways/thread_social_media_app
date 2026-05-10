import { jwtDecode } from "jwt-decode";

type DecodedToken = {
  _id: string;
  email?: string;
  phoneNumber?: string;
  iat?: number;
  exp?: number;
};

export const decodeToken = (token: string): DecodedToken | null => {
  try {
    if (!token) return null;
    const decoded = jwtDecode<DecodedToken>(token);
    return decoded;
  } catch {
    return null;
  }
};
