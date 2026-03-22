import { queryStringGenerator } from "@/lib/utils";
import { apis } from "./baseApi";
import onQueryStarted from "@/utils/handleApiError";

const adminApi = apis.injectEndpoints({
  endpoints: (builder) => ({
    getAdminDashboard: builder.query({
      query: () => ({
        url: "admin/dashboard",
      }),
    }),
    getAutoProofLogs: builder.query({
      query: (filter) => ({
        url: queryStringGenerator("admin/autoproof_logs", filter),
      }),
      providesTags: ["Admin"],
      onQueryStarted,
    }),
    getAdminRevenue: builder.query({
      query: (filter) => ({
        url: queryStringGenerator("admin/revenue", filter),
      }),
      providesTags: ["Admin"],
      onQueryStarted,
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetAdminDashboardQuery,
  useLazyGetAdminDashboardQuery,
  useGetAutoProofLogsQuery,
  useGetAdminRevenueQuery,
  useLazyGetAdminRevenueQuery,
} = adminApi;
