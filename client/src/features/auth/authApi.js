import { baseApi } from "../../services/baseApi";
import { setCredentials, setUser, logout } from "./authSlice";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Member registration
    register: builder.mutation({
      query: (userData) => ({
        url: "/auth/register",
        method: "POST",
        body: userData,
      }),
    }),

    // Member login
    login: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),

      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          dispatch(
            setCredentials({
              user: data.user,
              token: data.token,
            }),
          );
        } catch (error) {
          // Login errors are handled by the component.
        }
      },

      invalidatesTags: ["Auth"],
    }),

    // Get currently authenticated user
    getMe: builder.query({
      query: () => "/auth/me",

      providesTags: ["Auth"],

      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          dispatch(setUser(data.user));
        } catch (error) {
          dispatch(logout());
        }
      },
    }),
  }),
});

export const { useRegisterMutation, useLoginMutation, useGetMeQuery } = authApi;

// Client-side logout
export const logoutUser = () => (dispatch) => {
  dispatch(logout());
  dispatch(baseApi.util.resetApiState());
};
