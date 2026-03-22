import { queryStringGenerator } from "@/lib/utils";
import { apis } from "./baseApi";
import onQueryStarted from "@/utils/handleApiError";

const transactionsApi = apis.injectEndpoints({
  endpoints: (builder) => ({
    getTransactions: builder.query({
      query: (filter) => ({
        url: queryStringGenerator("transactions", filter),
      }),
      onQueryStarted,
      providesTags: ["Transactions"],
    }),
    createTransaction: builder.mutation({
      query: (data) => ({
        url: "transactions",
        method: "POST",
        body: data,
      }),
      onQueryStarted,
      invalidatesTags: ["Transactions"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetTransactionsQuery, useCreateTransactionMutation } =
  transactionsApi;
