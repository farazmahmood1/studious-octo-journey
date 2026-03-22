import onQueryStarted from "@/utils/handleApiError";
import onCacheEntryAdded from "@/utils/handleApiSuccess";
import { queryStringGenerator } from "@/lib/utils";

import { apis } from "./baseApi";

const notificationsApi = apis.injectEndpoints({
  endpoints: (builder) => ({
    // ============================================
    // Admin Endpoints (Create, Update, Delete)
    // ============================================

    createNotification: builder.mutation({
      query: (data) => ({
        url: "notifications/",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Notifications"],
      onCacheEntryAdded,
      onQueryStarted,
    }),

    updateNotification: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `notifications/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Notifications"],
      onCacheEntryAdded,
      onQueryStarted,
    }),

    deleteNotification: builder.mutation({
      query: (id) => ({
        url: `notifications/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Notifications"],
      onCacheEntryAdded,
      onQueryStarted,
    }),

    // ============================================
    // User Endpoints (Read Operations)
    // ============================================

    getNotifications: builder.query({
      query: (params = {}) => ({
        url: queryStringGenerator("notifications", params),
      }),
      providesTags: ["Notifications"],
      onQueryStarted,
    }),

    getNotification: builder.query({
      query: (id) => ({
        url: `notifications/${id}`,
      }),
      providesTags: ["Notifications"],
      onQueryStarted,
    }),

    getUnreadCount: builder.query({
      query: () => ({
        url: "notifications/unread/count",
      }),
      providesTags: ["Notifications"],
      onQueryStarted,
    }),

    // ============================================
    // Mark as Read Operations
    // ============================================

    markNotificationAsRead: builder.mutation({
      query: (id) => ({
        url: `notifications/${id}/read`,
        method: "POST",
      }),
      invalidatesTags: ["Notifications"],
      onCacheEntryAdded,
      onQueryStarted,
    }),

    markAllNotificationsAsRead: builder.mutation({
      query: () => ({
        url: "notifications/read-all",
        method: "POST",
      }),
      invalidatesTags: ["Notifications"],
      onCacheEntryAdded,
      onQueryStarted,
    }),
  }),
});

export const {
  // Admin mutations
  useCreateNotificationMutation,
  useUpdateNotificationMutation,
  useDeleteNotificationMutation,

  // User queries
  useGetNotificationsQuery,
  useGetNotificationQuery,
  useGetUnreadCountQuery,

  // Mark as read mutations
  useMarkNotificationAsReadMutation,
  useMarkAllNotificationsAsReadMutation,
} = notificationsApi;

export default notificationsApi;
