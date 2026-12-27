const routePreloaders = {
  "/admin/dashboard": () => import("../pages/admin/AdminDashboard"),
  "/admin/members": () => import("../pages/admin/Members"),
  "/admin/pending-members": () => import("../pages/admin/PendingMembers"),
  "/admin/previous-members": () => import("../pages/admin/PreviousMembers"),
  "/admin/renewal-requests": () => import("../pages/admin/RenewalRequests"),

  "/dashboard": () => import("../pages/member/MemberDashboard"),
  "/dashboard/fitness-form": () => import("../pages/member/FitnessForm"),
  "/dashboard/measurements": () => import("../pages/member/Measurements"),
  "/dashboard/progress": () => import("../pages/member/Progress"),
  "/dashboard/profile": () => import("../pages/member/Profile"),

  "/member/renew-membership": () => import("../pages/member/RenewMembership"),
};

const preloadedRoutes = new Set();

export function preloadRoute(path) {
  const preload = routePreloaders[path];

  if (!preload || preloadedRoutes.has(path)) return;

  preloadedRoutes.add(path);

  preload().catch((error) => {
    preloadedRoutes.delete(path);
    console.error(`Failed to preload route: ${path}`, error);
  });
}
