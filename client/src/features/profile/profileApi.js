import { baseApi } from "../../services/baseApi";

export const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMyFitnessProfile: builder.query({
      query: () => "/fitness/me",
      providesTags: ["Fitness"],
    }),
  }),
});

export const { useGetMyFitnessProfileQuery } = profileApi;