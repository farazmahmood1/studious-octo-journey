import { apis } from "./baseApi";
import onQueryStarted from "@/utils/handleApiError";

const agentPerformanceApi = apis.injectEndpoints({
  endpoints: (builder) => ({
    getAgentPerformance: builder.query({
      query: (params = {}) => {
        const qs = new URLSearchParams();
        if (params.start_date) qs.set("start_date", params.start_date);
        if (params.end_date) qs.set("end_date", params.end_date);
        return { url: `dashboard/agent-performance?${qs}` };
      },
      providesTags: ["AgentPerformance"],
      onQueryStarted,
    }),

    getAgentLeaderboard: builder.query({
      query: (params = {}) => {
        const qs = new URLSearchParams();
        if (params.start_date) qs.set("start_date", params.start_date);
        if (params.end_date) qs.set("end_date", params.end_date);
        if (params.sort_by) qs.set("sort_by", params.sort_by);
        return { url: `dashboard/agent-performance/leaderboard?${qs}` };
      },
      providesTags: ["AgentPerformance"],
      onQueryStarted,
    }),

    getDepartmentAnalytics: builder.query({
      query: (params = {}) => {
        const qs = new URLSearchParams();
        if (params.start_date) qs.set("start_date", params.start_date);
        if (params.end_date) qs.set("end_date", params.end_date);
        return { url: `dashboard/department-analytics?${qs}` };
      },
      providesTags: ["DeptAnalytics"],
      onQueryStarted,
    }),

    getDepartmentComparison: builder.query({
      query: ({ dept1, dept2, start_date, end_date }) => {
        const qs = new URLSearchParams({ dept1, dept2 });
        if (start_date) qs.set("start_date", start_date);
        if (end_date) qs.set("end_date", end_date);
        return { url: `dashboard/department-analytics/comparison?${qs}` };
      },
      providesTags: ["DeptAnalytics"],
      onQueryStarted,
    }),
  }),
});

export const {
  useGetAgentPerformanceQuery,
  useGetAgentLeaderboardQuery,
  useGetDepartmentAnalyticsQuery,
  useGetDepartmentComparisonQuery,
} = agentPerformanceApi;

export default agentPerformanceApi;
