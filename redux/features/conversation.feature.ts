import { baseApi } from "../api/baseApi";

const ConversationApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // JOIN THE SYSTEM
    createConversation: builder.mutation({
      query: (payload) => ({
        url: "/conversation/create",
        method: "POST",
        body: payload,
      }),
    }),

    // LOAD ALL CONVERSATION
    loadConversation: builder.query({
      query: (payload) => ({
        url: `/conversation/load?idType=${payload.idType}&id=${payload.resolveId}`,
      }),
    }),
    // LOAD ALL CONVERSATION
    loadChattingPeople: builder.query({
      query: () => ({
        url: `/conversation/load-chats`,
      }),
    }),
  }),
});

export const {
  useCreateConversationMutation,
  useLoadConversationQuery,
  useLoadChattingPeopleQuery,
} = ConversationApi;
