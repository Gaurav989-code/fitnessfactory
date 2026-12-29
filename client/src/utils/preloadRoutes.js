import {
  loadAdminDashboard,
  loadMembers,
  loadPendingMembers,
  loadPreviousMembers,
  loadRenewalRequests,
  loadMemberDashboard,
  loadFitnessForm,
  loadMeasurements,
  loadProgress,
  loadProfile,
  loadRenewMembership,
} from "./routeImports";

const routePreloaders = {
  "/admin/dashboard": loadAdminDashboard,
  "/admin/members": loadMembers,
  "/admin/pending-members": loadPendingMembers,
  "/admin/previous-members": loadPreviousMembers,
  "/admin/renewal-requests": loadRenewalRequests,

  "/dashboard": loadMemberDashboard,
  "/dashboard/fitness-form": loadFitnessForm,
  "/dashboard/measurements": loadMeasurements,
  "/dashboard/progress": loadProgress,
  "/dashboard/profile": loadProfile,

  "/member/renew-membership": loadRenewMembership,
};

const preloadedRoutes = new Set();

export function preloadRoute(path) {
  const preload = routePreloaders[path];

  if (!preload || preloadedRoutes.has(path)) return;

  const promise = preload();

  preloadedRoutes.add(path);

  promise.catch((error) => {
    preloadedRoutes.delete(path);
    console.error(`Failed to preload route: ${path}`, error);
  });

  return promise;
}
