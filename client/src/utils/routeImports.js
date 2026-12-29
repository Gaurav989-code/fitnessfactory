// Public Pages
export const loadHome = () => import("../pages/Home");
export const loadFitnessCalculator = () => import("../pages/FitnessCalculator");
export const loadCalorieCalculator = () => import("../pages/CalorieCalculator");

// Facility Pages
export const loadCustomDietPlans = () =>
  import("../pages/facilities/CustomDietPlans");
export const loadSportsNutrition = () =>
  import("../pages/facilities/SportsNutrition");
export const loadCardio = () => import("../pages/facilities/Cardio");
export const loadTraining = () => import("../pages/facilities/Training");

// Member Pages
export const loadMemberDashboard = () =>
  import("../pages/member/MemberDashboard");
export const loadFitnessForm = () => import("../pages/member/FitnessForm");
export const loadMeasurements = () => import("../pages/member/Measurements");
export const loadProgress = () => import("../pages/member/Progress");
export const loadProfile = () => import("../pages/member/Profile");
export const loadRenewMembership = () =>
  import("../pages/member/RenewMembership");

// Admin Pages
export const loadAdminDashboard = () => import("../pages/admin/AdminDashboard");
export const loadMembers = () => import("../pages/admin/Members");
export const loadMemberDetails = () => import("../pages/admin/MemberDetails");
export const loadPendingMembers = () => import("../pages/admin/PendingMembers");
export const loadPreviousMembers = () =>
  import("../pages/admin/PreviousMembers");
export const loadRenewalRequests = () =>
  import("../pages/admin/RenewalRequests");
