import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = import.meta.env.VITE_SERVER_BASE_URL;

const rawBaseQuery = fetchBaseQuery({
  baseUrl,
  credentials: "include",
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  // 2️⃣ If unauthorized, try to refresh token
  if (result.error && result.error.status === 401) {
    const refreshResult = await rawBaseQuery(
      { url: "/auth/refresh", method: "POST" }, // use absolute route
      api,
      extraOptions
    );

    if (refreshResult.data) {
      // 3️⃣ Retry the original request with the refreshed token
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      // 4️⃣ Refresh failed → logout user globally
      api.dispatch({ type: "auth/setUnAuthenticated" });
    }
  }

  return result;
};

export const apis = createApi({
  reducerPath: "apis",
  baseQuery: baseQueryWithReauth,
  keepUnusedDataFor: 10,
  tagTypes: [
    "Auth",
    "Teams",
    "Patients",
    "PatientTodos",
    "AgentTasks",
    "Transactions",
    "Admin",
    "Notifications",
    "AuditLogs",
    "AgentPerformance",
    "DeptAnalytics",
    "Communications",
    "SavedViews",
    "BulkOps",
    "EscalationRules",
  ],
  endpoints: () => ({}),
});
