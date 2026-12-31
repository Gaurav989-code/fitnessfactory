import { baseApi } from "../../services/baseApi";

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // DASHBOARD
    getAdminDashboardStats: builder.query({
      query: () => "/admin/dashboard-stats",
      providesTags: ["Member"],
    }),

    // ALL MEMBERS
    getAdminUsers: builder.query({
      query: (params) => ({
        url: "/admin/users",
        params,
      }),
      providesTags: ["Member"],
    }),

    // PENDING MEMBERS
    getPendingUsers: builder.query({
      query: (params) => ({
        url: "/admin/pending-users",
        params,
      }),
      providesTags: ["Member"],
    }),

    // APPROVE MEMBER
    approveUser: builder.mutation({
      query: ({ id, plan, durationDays }) => ({
        url: `/admin/users/${id}/approve`,
        method: "PATCH",
        body: {
          plan,
          ...(durationDays ? { durationDays } : {}),
        },
      }),
      invalidatesTags: ["Member"],
    }),

    // REJECT MEMBER
    rejectUser: builder.mutation({
      query: (id) => ({
        url: `/admin/users/${id}/reject`,
        method: "PATCH",
      }),
      invalidatesTags: ["Member"],
    }),

    // DELETE MEMBER
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/admin/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Member"],
    }),

    // MEMBER DETAILS
    getMemberDetails: builder.query({
      query: (id) => `/admin/users/${id}/details`,
      providesTags: (result, error, id) => [{ type: "Member", id }],
    }),

    // PREVIOUS MEMBERS
    getPreviousMembers: builder.query({
      query: ({ search = "", page = 1, limit = 10 } = {}) => ({
        url: "/admin/previous-members",
        params: { search, page, limit },
      }),
      providesTags: ["PreviousMembers"],
      keepUnusedDataFor: 300,
    }),

    // ADMIN NOTIFICATIONS
    getAdminNotifications: builder.query({
      query: ({ page = 1, limit = 20 } = {}) => ({
        url: "/notifications",
        params: { page, limit },
      }),
      providesTags: ["Notification"],
    }),

    // MARK ONE NOTIFICATION AS READ
    markNotificationRead: builder.mutation({
      query: (id) => ({
        url: `/notifications/${id}/read`,
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),

    // MARK ALL NOTIFICATIONS AS READ
    markAllNotificationsRead: builder.mutation({
      query: () => ({
        url: "/notifications/read-all",
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),

    // GET ALL RENEWAL REQUESTS (ADMIN)
    getRenewalRequests: builder.query({
      query: () => "/renewals/admin",
      providesTags: ["Renewal"],
    }),

    // APPROVE RENEWAL
    approveRenewalRequest: builder.mutation({
      query: ({ id, adminNote = "" }) => ({
        url: `/renewals/${id}/approve`,
        method: "PATCH",
        body: { adminNote },
      }),
      invalidatesTags: ["Renewal", "Member", "Notification"],
    }),

    // REJECT RENEWAL
    rejectRenewalRequest: builder.mutation({
      query: ({ id, adminNote = "" }) => ({
        url: `/renewals/${id}/reject`,
        method: "PATCH",
        body: { adminNote },
      }),
      invalidatesTags: ["Renewal", "Notification"],
    }),

    // MEMBER RENEWAL HISTORY
    getMyRenewalRequests: builder.query({
      query: () => "/renewals/my-requests",
      providesTags: ["Renewal"],
    }),

    // SUBMIT MEMBER RENEWAL REQUEST
    createRenewalRequest: builder.mutation({
      query: (body) => ({
        url: "/renewals",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Renewal"],
    }),
    // MEMBER NOTIFICATIONS
    getMyNotifications: builder.query({
      query: ({ page = 1, limit = 20 } = {}) => ({
        url: "/notifications/my",
        params: { page, limit },
      }),
      providesTags: ["Notification"],
    }),

    markMyNotificationRead: builder.mutation({
      query: (id) => ({
        url: `/notifications/my/${id}/read`,
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),

    markAllMyNotificationsRead: builder.mutation({
      query: () => ({
        url: "/notifications/my/read-all",
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

// MAIN HOOK EXPORTS
export const {
  useGetAdminDashboardStatsQuery,
  useGetAdminUsersQuery,
  useGetPendingUsersQuery,
  useApproveUserMutation,
  useRejectUserMutation,
  useDeleteUserMutation,
  useGetMemberDetailsQuery,
  useGetPreviousMembersQuery,
  useGetAdminNotificationsQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,

  useGetMyNotificationsQuery,
  useMarkMyNotificationReadMutation,
  useMarkAllMyNotificationsReadMutation,

  // Admin renewal hooks
  useGetRenewalRequestsQuery,
  useApproveRenewalRequestMutation,
  useRejectRenewalRequestMutation,

  // Member renewal hooks
  useGetMyRenewalRequestsQuery,
  useCreateRenewalRequestMutation,
} = adminApi;

// BACKWARD-COMPATIBLE ALIASES
export const useApproveMemberMutation = useApproveUserMutation;
export const useRejectMemberMutation = useRejectUserMutation;
export const useDeleteMemberMutation = useDeleteUserMutation;
export const useGetAdminMemberDetailsQuery = useGetMemberDetailsQuery;
