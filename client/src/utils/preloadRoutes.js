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

// Cache promises to avoid duplicate imports.
const preloadedRoutes = new Map();

export function preloadRoute(path) {
  const preload = routePreloaders[path];

  if (!preload) return Promise.resolve();

  // Reuse existing preload request.
  if (preloadedRoutes.has(path)) {
    return preloadedRoutes.get(path);
  }

  const promise = preload().catch((error) => {
    preloadedRoutes.delete(path);

    console.error(`Failed to preload route: ${path}`, error);

    throw error;
  });

  preloadedRoutes.set(path, promise);

  return promise;
}
