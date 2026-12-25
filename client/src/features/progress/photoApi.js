import { baseApi } from "../../services/baseApi";

export const photoApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Upload progress photos
    uploadProgressPhotos: builder.mutation({
      query: ({ measurementId, photos }) => {
        const formData = new FormData();

        ["front", "back", "side"].forEach((side) => {
          if (photos[side]) {
            formData.append(side, photos[side]);
          }
        });

        return {
          url: `/photos/${measurementId}/photos`,
          method: "POST",
          body: formData,
        };
      },
      invalidatesTags: ["Measurement"],
    }),

    // Delete an individual progress photo
    deleteProgressPhoto: builder.mutation({
      query: ({ measurementId, view }) => ({
        url: `/photos/${measurementId}/photos/${view}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Measurement"],
    }),
  }),
});

export const {
  useUploadProgressPhotosMutation,
  useDeleteProgressPhotoMutation,
} = photoApi;
