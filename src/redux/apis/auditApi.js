import { apis } from "./baseApi";
import { queryStringGenerator } from "@/lib/utils";
import onQueryStarted from "@/utils/handleApiError";

const auditApi = apis.injectEndpoints({
  endpoints: (builder) => ({
    getPatientAuditTrail: builder.query({
      query: ({ patientId, page = 1, size = 50 }) => ({
        url: `audit/patient/${patientId}?page=${page}&size=${size}`,
      }),
      providesTags: ["AuditLogs"],
      onQueryStarted,
    }),

    getAuditLogs: builder.query({
      query: (params = {}) => ({
        url: queryStringGenerator("audit/logs", params),
      }),
      providesTags: ["AuditLogs"],
      onQueryStarted,
    }),

    getUserActivity: builder.query({
      query: ({ userId, page = 1, size = 50 }) => ({
        url: `audit/user-activity/${userId}?page=${page}&size=${size}`,
      }),
      providesTags: ["AuditLogs"],
      onQueryStarted,
    }),

    getComplianceReport: builder.query({
      query: ({ startDate, endDate, reportType = "all" }) => ({
        url: `audit/compliance-report?start_date=${startDate}&end_date=${endDate}&report_type=${reportType}`,
      }),
      onQueryStarted,
    }),
  }),
});

export const {
  useGetPatientAuditTrailQuery,
  useGetAuditLogsQuery,
  useGetUserActivityQuery,
  useGetComplianceReportQuery,
} = auditApi;

export default auditApi;
