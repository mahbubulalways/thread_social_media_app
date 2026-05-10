import { baseApi } from "../api/baseApi";

const userApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getMatchUsers: builder.query({
      query: (payload) => ({
        url: "/user/matched",
        method: "POST",
        body: payload,
      }),
    }),

    // GET SINGLE
    getSingleUser: builder.query({
      query: (id: string) => ({
        url: `/user/${id}`,
      }),
    }),
  }),
});

export const { useLazyGetMatchUsersQuery, useGetSingleUserQuery } = userApi;
