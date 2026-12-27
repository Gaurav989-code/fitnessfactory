import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

// Layout Components
import Navbar from "./components/layout/Navbar";
import ScrollToTop from "./components/layout/ScrollToTop";
import Footer from "./components/layout/Footer";

// Common Components
import PageLoader from "./components/common/PageLoader";

// Authentication & Layouts
import ProtectedRoute from "./features/auth/ProtectedRoute";
import MemberLayout from "./components/member/MemberLayout";
import AdminLayout from "./components/admin/AdminLayout";

// Load Login immediately for faster navigation
import Login from "./pages/Login";

// Public Pages
const Home = lazy(() => import("./pages/Home"));
const FitnessCalculator = lazy(() => import("./pages/FitnessCalculator"));
const CalorieCalculator = lazy(() => import("./pages/CalorieCalculator"));
const Register = lazy(() => import("./pages/Register"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Member Pages
const MemberDashboard = lazy(() => import("./pages/member/MemberDashboard"));
const FitnessForm = lazy(() => import("./pages/member/FitnessForm"));
const Measurements = lazy(() => import("./pages/member/Measurements"));
const Progress = lazy(() => import("./pages/member/Progress"));
const Profile = lazy(() => import("./pages/member/Profile"));
const RenewMembership = lazy(() => import("./pages/member/RenewMembership"));

// Admin Pages
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const Members = lazy(() => import("./pages/admin/Members"));
const MemberDetails = lazy(() => import("./pages/admin/MemberDetails"));
const PendingMembers = lazy(() => import("./pages/admin/PendingMembers"));
const PreviousMembers = lazy(() => import("./pages/admin/PreviousMembers"));
const RenewalRequests = lazy(() => import("./pages/admin/RenewalRequests"));

// Facility Pages
const CustomDietPlans = lazy(
  () => import("./pages/facilities/CustomDietPlans"),
);
const SportsNutrition = lazy(
  () => import("./pages/facilities/SportsNutrition"),
);
const Cardio = lazy(() => import("./pages/facilities/Cardio"));
const Training = lazy(() => import("./pages/facilities/Training"));

export default function App() {
  const location = useLocation();

  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/member") ||
    location.pathname.startsWith("/admin");

  return (
    <>
      <ScrollToTop />

      {!hideLayout && <Navbar />}

      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Main Website */}
          <Route path="/" element={<Home />} />

          <Route path="/fitness-calculator" element={<FitnessCalculator />} />

          <Route path="/calorie-calculator" element={<CalorieCalculator />} />

          {/* Facilities */}
          <Route path="/facilities/diet-plans" element={<CustomDietPlans />} />

          <Route
            path="/facilities/sports-nutrition"
            element={<SportsNutrition />}
          />

          <Route path="/facilities/cardio" element={<Cardio />} />

          <Route path="/facilities/training" element={<Training />} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Member Routes */}
          <Route element={<ProtectedRoute allowedRoles={["member"]} />}>
            <Route path="/dashboard" element={<MemberLayout />}>
              <Route index element={<MemberDashboard />} />
              <Route path="fitness-form" element={<FitnessForm />} />
              <Route path="measurements" element={<Measurements />} />
              <Route path="progress" element={<Progress />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            <Route path="/member" element={<MemberLayout />}>
              <Route path="renew-membership" element={<RenewMembership />} />
            </Route>
          </Route>

          {/* Protected Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="members" element={<Members />} />
              <Route path="members/:id" element={<MemberDetails />} />
              <Route path="pending-members" element={<PendingMembers />} />
              <Route path="previous-members" element={<PreviousMembers />} />
              <Route path="renewal-requests" element={<RenewalRequests />} />
            </Route>
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      {!hideLayout && <Footer />}
    </>
  );
}
