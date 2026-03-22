import onCacheEntryAdded from "@/utils/handleApiSuccess";
import { apis } from "./baseApi";

const agentApi = apis.injectEndpoints({
  endpoints: (builder) => ({
    getAgentTasks: builder.query({
      query: () => ({
        url: "agent/tasks",
      }),
      providesTags: ["AgentTasks"],
      onCacheEntryAdded,
    }),
  }),
});

export const { useGetAgentTasksQuery } = agentApi;
