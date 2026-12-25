import { baseApi } from "../../services/baseApi";

export const measurementApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all measurements for logged-in member
    getMyMeasurements: builder.query({
      query: () => "/measurements",
      providesTags: ["Measurement"],
    }),

    // Get individual measurement
    getMeasurementById: builder.query({
      query: (id) => `/measurements/${id}`,
      providesTags: (result, error, id) => [{ type: "Measurement", id }],
    }),

    // Add measurement
    addMeasurement: builder.mutation({
      query: (measurementData) => ({
        url: "/measurements",
        method: "POST",
        body: measurementData,
      }),
      invalidatesTags: ["Measurement"],
    }),

    // Update measurement
    updateMeasurement: builder.mutation({
      query: ({ id, ...measurementData }) => ({
        url: `/measurements/${id}`,
        method: "PATCH",
        body: measurementData,
      }),
      invalidatesTags: (result, error, { id }) => [
        "Measurement",
        { type: "Measurement", id },
      ],
    }),

    // Delete measurement
    deleteMeasurement: builder.mutation({
      query: (id) => ({
        url: `/measurements/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Measurement"],
    }),
  }),
});

export const {
  useGetMyMeasurementsQuery,
  useGetMeasurementByIdQuery,
  useAddMeasurementMutation,
  useUpdateMeasurementMutation,
  useDeleteMeasurementMutation,
} = measurementApi;
