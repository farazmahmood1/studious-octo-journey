import { queryStringGenerator } from "@/lib/utils";
import { apis } from "./baseApi";
import onQueryStarted from "@/utils/handleApiError";

const teamsApi = apis.injectEndpoints({
  endpoints: (builder) => ({
    getTeams: builder.query({
      query: (filter) => ({
        url: queryStringGenerator("teams", filter),
      }),
      onQueryStarted,
      providesTags: ["Teams"],
    }),
    createTeam: builder.mutation({
      query: (data) => ({
        url: "teams",
        method: "POST",
        body: data,
      }),
      onQueryStarted,
      invalidatesTags: ["Teams"],
    }),
    uploadTeamImage: builder.mutation({
      query: (file) => {
        const formData = new FormData();
        formData.append("file", file);
        return {
          url: "teams/upload-image",
          method: "POST",
          body: formData,
        };
      },
      onQueryStarted,
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetTeamsQuery,
  useCreateTeamMutation,
  useUploadTeamImageMutation,
} = teamsApi;
