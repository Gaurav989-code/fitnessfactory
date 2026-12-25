import { baseApi } from "../../services/baseApi";

export const fitnessApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get current member's fitness profile
    getMyFitnessProfile: builder.query({
      query: () => "/fitness/me",
      providesTags: ["Fitness"],
    }),

    // Submit initial fitness profile
    submitFitnessProfile: builder.mutation({
      query: (profileData) => ({
        url: "/fitness/submit",
        method: "POST",
        body: profileData,
      }),
      invalidatesTags: ["Fitness"],
    }),
  }),
});

export const { useGetMyFitnessProfileQuery, useSubmitFitnessProfileMutation } =
  fitnessApi;
