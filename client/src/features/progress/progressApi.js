import { baseApi } from "../../services/baseApi";

export const progressApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProgressSummary: builder.query({
      query: () => "/progress/summary",
      providesTags: ["Measurement"],
    }),

    getWeightProgress: builder.query({
      query: () => "/progress/weight",
      providesTags: ["Measurement"],
    }),

    getBodyMeasurementProgress: builder.query({
      query: () => "/progress/body-measurements",
      providesTags: ["Measurement"],
    }),

    getProgressPhotos: builder.query({
      query: () => "/progress/photos",
      providesTags: ["Measurement"],
    }),
  }),
});

export const {
  useGetProgressSummaryQuery,
  useGetWeightProgressQuery,
  useGetBodyMeasurementProgressQuery,
  useGetProgressPhotosQuery,
} = progressApi;
