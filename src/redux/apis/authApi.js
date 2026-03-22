import onQueryStarted from "@/utils/handleApiError";
import onCacheEntryAdded from "@/utils/handleApiSuccess";

import { apis } from "./baseApi";
import { queryStringGenerator } from "@/lib/utils";
import { setUnAuthenticated } from "../slice/auth";
import toast from "react-hot-toast";

const authApi = apis.injectEndpoints({
  endpoints: (builder) => ({
    getUserProfile: builder.query({
      query: () => ({
        url: "auth/me",
      }),
      providesTags: ["Auth"],
      // onCacheEntryAdded,
      // onQueryStarted,
    }),

    signup: builder.mutation({
      query: (data) => ({
        url: "auth/signup",
        method: "POST",
        body: data,
      }),
      onCacheEntryAdded,
      onQueryStarted,
    }),

    login: builder.mutation({
      query: (data) => ({
        url: "auth/login",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
      onCacheEntryAdded,
      onQueryStarted,
    }),

    googleLogin: builder.mutation({
      query: (data) => ({
        url: "auth/google",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
      onCacheEntryAdded,
      onQueryStarted,
    }),

    logout: builder.mutation({
      query: () => ({
        url: "auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
      // onCacheEntryAdded,
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(setUnAuthenticated());
          toast.success("Logged out successfully!");
        } catch (err) {
          console.log(err);
          toast.error("Logout failed");
        }
      },
    }),

    verifyEmail: builder.mutation({
      query: (code) => ({
        url: "auth/verify-email",
        method: "POST",
        body: { code },
      }),
      onCacheEntryAdded,
      onQueryStarted,
    }),

    resendCode: builder.mutation({
      query: (data) => ({
        url: "auth/resend-code",
        method: "POST",
        body: data,
      }),
      onCacheEntryAdded,
      onQueryStarted,
    }),

    forgotPassword: builder.mutation({
      query: (data) => ({
        url: "auth/forgot-password",
        method: "POST",
        body: data,
      }),
      onCacheEntryAdded,
      onQueryStarted,
    }),

    resetPassword: builder.mutation({
      query: (data) => ({
        url: "auth/reset-password",
        method: "POST",
        body: data,
      }),
      onCacheEntryAdded,
      onQueryStarted,
    }),

    updateProfile: builder.mutation({
      query: (data) => ({
        url: "auth/update-profile",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Auth"],
      onCacheEntryAdded,
      onQueryStarted,
    }),

    updatePassword: builder.mutation({
      query: (data) => ({
        url: "auth/update-password",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Auth"],
      onCacheEntryAdded,
      onQueryStarted,
    }),

    refreshToken: builder.mutation({
      query: () => ({
        url: "refresh",
        method: "POST",
      }),
    }),
    getAllBetaUsers: builder.query({
      query: (filters) => ({
        url: queryStringGenerator("auth/beta-users", filters),
      }),
      onQueryStarted,
    }),
    createBetaUser: builder.mutation({
      query: (data) => ({
        url: "auth/beta-users",
        method: "POST",
        body: data,
      }),
      onQueryStarted,
    }),
    deleteBetaUser: builder.mutation({
      query: (id) => ({
        url: `auth/beta-users/${id}`,
        method: "DELETE",
      }),
      onQueryStarted,
    }),
  }),
});

export const {
  useGetUserProfileQuery,
  useSignupMutation,
  useLoginMutation,
  useGoogleLoginMutation,
  useLogoutMutation,
  useVerifyEmailMutation,
  useResendCodeMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useUpdateProfileMutation,
  useUpdatePasswordMutation,
  useRefreshTokenMutation,
  useLazyGetAllBetaUsersQuery,
  useGetAllBetaUsersQuery,
  useCreateBetaUserMutation,
  useDeleteBetaUserMutation,
} = authApi;
