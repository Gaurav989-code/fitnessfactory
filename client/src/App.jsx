import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

// Shared route imports
import {
  loadHome,
  loadFitnessCalculator,
  loadCalorieCalculator,
  loadCustomDietPlans,
  loadSportsNutrition,
  loadCardio,
  loadTraining,
  loadMemberDashboard,
  loadFitnessForm,
  loadMeasurements,
  loadProgress,
  loadProfile,
  loadRenewMembership,
  loadAdminDashboard,
  loadMembers,
  loadMemberDetails,
  loadPendingMembers,
  loadPreviousMembers,
  loadRenewalRequests,
} from "./utils/routeImports";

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

// Authentication Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

// Public Pages
const Home = lazy(loadHome);
const FitnessCalculator = lazy(loadFitnessCalculator);
const CalorieCalculator = lazy(loadCalorieCalculator);

// Facility Pages
const CustomDietPlans = lazy(loadCustomDietPlans);
const SportsNutrition = lazy(loadSportsNutrition);
const Cardio = lazy(loadCardio);
const Training = lazy(loadTraining);

// Member Pages
const MemberDashboard = lazy(loadMemberDashboard);
const FitnessForm = lazy(loadFitnessForm);
const Measurements = lazy(loadMeasurements);
const Progress = lazy(loadProgress);
const Profile = lazy(loadProfile);
const RenewMembership = lazy(loadRenewMembership);

// Admin Pages
const AdminDashboard = lazy(loadAdminDashboard);
const Members = lazy(loadMembers);
const MemberDetails = lazy(loadMemberDetails);
const PendingMembers = lazy(loadPendingMembers);
const PreviousMembers = lazy(loadPreviousMembers);
const RenewalRequests = lazy(loadRenewalRequests);

export default function App() {
  const location = useLocation();

  // Show loader whenever the homepage is loaded or refreshed.
  const [showPreloader, setShowPreloader] = useState(
    () => location.pathname === "/",
  );

  // Show loader on homepage navigation and refresh.
  useEffect(() => {
    if (location.pathname === "/") {
      setShowPreloader(true);
    }
  }, [location.pathname]);

  const hideLayout =
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/member") ||
    location.pathname.startsWith("/admin");

  return (
    <>
      <ScrollToTop />

      {/* Website Page Loader */}
      <AnimatePresence>
        {showPreloader && (
          <PageLoader onComplete={() => setShowPreloader(false)} />
        )}
      </AnimatePresence>

      {/* Navbar */}
      {!hideLayout && <Navbar />}

      {/* Application Routes */}
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center bg-[#080808]">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#FF8A00] border-t-transparent" />
          </div>
        }
      >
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

      {/* Footer */}
      {!hideLayout && <Footer />}
    </>
  );
}
