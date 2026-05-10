import { baseApi } from "../api/baseApi";

const authApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // JOIN THE SYSTEM
    getStarted: builder.mutation({
      query: (payload) => ({
        url: "/user/get-started",
        method: "POST",
        body: payload,
      }),
    }),

    // VERIFY OTP
    verifyOTP: builder.mutation({
      query: (payload) => ({
        url: "/auth/verify",
        method: "POST",
        body: payload,
      }),
    }),

    // RESENDOTP
    resendOTPCode: builder.mutation({
      query: (payload) => ({
        url: "/auth/resend-otp",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const {
  useVerifyOTPMutation,
  useResendOTPCodeMutation,
  useGetStartedMutation,
} = authApi;
