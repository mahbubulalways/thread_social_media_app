import AsyncStorage from "@react-native-async-storage/async-storage";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const AUTH_KEY = "token";

// Async prepareHeaders function
const baseQuery = fetchBaseQuery({
  baseUrl: "http://192.168.0.106:8000/api/v1",
  prepareHeaders: async (headers) => {
    const token = await AsyncStorage.getItem(AUTH_KEY);
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery,
  endpoints: (build) => ({}),
  tagTypes: [],
});
