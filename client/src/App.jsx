import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import ScrollToTop from "./components/layout/ScrollToTop";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import FitnessCalculator from "./pages/FitnessCalculator";
import CalorieCalculator from "./pages/CalorieCalculator";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

import ProtectedRoute from "./features/auth/ProtectedRoute";
import MemberLayout from "./components/member/MemberLayout";
import AdminLayout from "./components/admin/AdminLayout";

import MemberDashboard from "./pages/member/MemberDashboard";
import FitnessForm from "./pages/member/FitnessForm";
import Measurements from "./pages/member/Measurements";
import Progress from "./pages/member/Progress";
import Profile from "./pages/member/Profile";
import RenewMembership from "./pages/member/RenewMembership";

import AdminDashboard from "./pages/admin/AdminDashboard";
import Members from "./pages/admin/Members";
import MemberDetails from "./pages/admin/MemberDetails";
import PendingMembers from "./pages/admin/PendingMembers";
import PreviousMembers from "./pages/admin/PreviousMembers";
import RenewalRequests from "./pages/admin/RenewalRequests";

import CustomDietPlans from "./pages/facilities/CustomDietPlans";
import SportsNutrition from "./pages/facilities/SportsNutrition";
import Cardio from "./pages/facilities/Cardio";
import Training from "./pages/facilities/Training";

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
          {/* Member Dashboard */}
          <Route path="/dashboard" element={<MemberLayout />}>
            <Route index element={<MemberDashboard />} />
            <Route path="fitness-form" element={<FitnessForm />} />
            <Route path="measurements" element={<Measurements />} />
            <Route path="progress" element={<Progress />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          {/* Member Renewal */}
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

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}
