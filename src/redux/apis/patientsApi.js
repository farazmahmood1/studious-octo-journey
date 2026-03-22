import { queryStringGenerator } from "@/lib/utils";
import { apis } from "./baseApi";
import onQueryStarted from "@/utils/handleApiError";

const patientsApi = apis.injectEndpoints({
  endpoints: (builder) => ({
    getPatients: builder.query({
      query: (filter) => ({
        url: queryStringGenerator("patients", filter),
      }),
      providesTags: ["Patients"],
      onQueryStarted,
    }),
    getPatientById: builder.query({
      query: (patientId) => ({
        url: `patients/${patientId}`,
      }),
      providesTags: ["Patients"],
      onQueryStarted,
    }),
    createPatient: builder.mutation({
      query: (data) => ({
        url: "patients",
        method: "POST",
        body: data,
      }),
      onQueryStarted,
      invalidatesTags: ["Patients"],
    }),
    updatePatient: builder.mutation({
      query: ({ patientId, ...data }) => ({
        url: `patients/${patientId}`,
        method: "PUT",
        body: data,
      }),
      onQueryStarted,
    }),
    getPatientTodos: builder.query({
      query: ({ patientId, ...params }) => ({
        url: queryStringGenerator(`patient-todos/patient/${patientId}`, params),
      }),
      onQueryStarted,
      providesTags: ["PatientTodos"],
    }),
    createPatientTodo: builder.mutation({
      query: (data) => ({
        url: "patient-todos",
        method: "POST",
        body: data,
      }),
      onQueryStarted,
      invalidatesTags: ["PatientTodos"],
    }),
    updatePatientTodo: builder.mutation({
      query: ({ todoId, ...data }) => ({
        url: `patient-todos/${todoId}`,
        method: "PUT",
        body: data,
      }),
      onQueryStarted,
      invalidatesTags: ["PatientTodos"],
    }),
    deletePatientTodo: builder.mutation({
      query: (todoId) => ({
        url: `patient-todos/${todoId}`,
        method: "DELETE",
      }),
      onQueryStarted,
      invalidatesTags: ["PatientTodos"],
    }),
    updatePatientDescription: builder.mutation({
      query: ({ patientId, description }) => ({
        url: `patients/${patientId}/description`,
        method: "PATCH",
        body: { description },
      }),
      onQueryStarted,
      invalidatesTags: ["Patients"],
    }),
    getPatientHistory: builder.query({
      query: ({ patientId, ...params }) => ({
        url: queryStringGenerator(
          `patient-history/patient/${patientId}`,
          params
        ),
      }),
      onQueryStarted,
    }),
    updatePatientDayAvailablity: builder.mutation({
      query: ({ patientId, dayAvailability }) => ({
        url: `patients/${patientId}/day_availability`,
        method: "PATCH",
        body: { day_availability: dayAvailability },
      }),
      invalidatesTags: ["Patients"],
    }),
    getAllPatientHistory: builder.query({
      query: (filter) => ({
        url: queryStringGenerator(`patient-history`, filter),
      }),
      onQueryStarted,
      providesTags: ["Patients"],
    }),
    updateEscalate: builder.mutation({
      query: ({ patientId, data }) => ({
        url: `/patients/${patientId}/escalate`,
        method: "PATCH",
        body: data ?? {},
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetPatientsQuery,
  useGetPatientByIdQuery,
  useCreatePatientMutation,
  useUpdatePatientMutation,
  useGetPatientTodosQuery,
  useCreatePatientTodoMutation,
  useUpdatePatientTodoMutation,
  useDeletePatientTodoMutation,
  useUpdatePatientDescriptionMutation,
  useGetPatientHistoryQuery,
  useUpdatePatientDayAvailablityMutation,
  useGetAllPatientHistoryQuery,
  useUpdateEscalateMutation,
} = patientsApi;
