import { baseApi } from "@/redux/api/baseApi";

export const partnerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createPartner: builder.mutation({
      query: (data) => ({
        url: "/partners",
        method: "POST",
        body: data,
        formData: true,
      }),
      invalidatesTags: ["Partners"],
      async onQueryStarted(_, { queryFulfilled }) {
        try {
          await queryFulfilled;
        } catch {}
      },
    }),
    getAllPartners: builder.query({
      query: () => ({
        url: "/partners",
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ _id } : {
              _id: string
              }) => ({ type: "Partners", id: _id })),
              { type: "Partners", id: "LIST" },
            ]
          : [{ type: "Partners", id: "LIST" }],
    }),
    updatePartner: builder.mutation({
      query: ({ data, id }) => ({
        url: `/partners/${id}`,
        method: "PATCH",
        body: data,
        formData: true,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Partners", id },
        { type: "Partners", id: "LIST" },
      ],
    }),
    deletePartner: builder.mutation({
      query: ({ id }) => ({
        url: `/partners/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Partners", id },
        { type: "Partners", id: "LIST" },
      ],
    }),
    getPartnerById: builder.query({
      query: (id) => ({
        url: `/partners/${id}`,
      }),
      providesTags: (result, error, id) => [
        { type: "Partners", id },
      ],
    }),
  }),
});

export const {
  useCreatePartnerMutation,
  useGetAllPartnersQuery,
  useGetPartnerByIdQuery,
  useUpdatePartnerMutation,
  useDeletePartnerMutation,
} = partnerApi; 