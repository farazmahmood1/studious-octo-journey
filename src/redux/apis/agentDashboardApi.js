import { queryStringGenerator } from "../../lib/utils";
import { apis } from "./baseApi";

const agentDashboardApi = apis.injectEndpoints({
  endpoints: (builder) => ({
    getLoopStageStatistics: builder.query({
      query: ({ startDate, endDate }) => ({
        url: queryStringGenerator(
          `dashboard/statistics/loop-stages?start_date=${startDate}&end_date=${endDate}`
        ),
      }),
    }),
    getRevenueStatisticsToday: builder.query({
      query: () => ({
        url: "dashboard/statistics/revenue/today",
      }),
    }),
    getRevenueStatisticsAllMonths: builder.query({
      query: () => ({
        url: "dashboard/statistics/revenue/all-months",
      }),
    }),
    getDashboardLoopInfo: builder.query({
      query: () => ({
        url: "dashboard/loop-info",
      }),
    }),
    getKpiSummary: builder.query({
      query: () => ({
        url: "dashboard/statistics/kpi-summary",
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useLazyGetLoopStageStatisticsQuery,
  useGetRevenueStatisticsTodayQuery,
  useGetRevenueStatisticsAllMonthsQuery,
  useGetDashboardLoopInfoQuery,
  useGetKpiSummaryQuery,
} = agentDashboardApi;
