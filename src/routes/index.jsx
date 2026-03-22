import AuthLayout from "@/layouts/AuthLayout";
import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

// Public pages
import HomePage from "@/pages/home";

// Auth pages
import EmailVerificationPage from "@/pages/auth/EmailVerificationPage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import ResetPasswordPage from "@/pages/auth/ResetPasswordPage";

// Protected pages
import DashboardLayout from "@/layouts/DashboardLayout";
import DashboardHome from "@/pages/dashboard/home";
import DashboardLeads from "@/pages/dashboard/leads";
import LeadsInfo from "@/pages/dashboard/leadsInfo";
import Team from "@/pages/dashboard/team";

import { useIsAgentUser } from "@/lib/utils";
import CommandCenter from "@/pages/dashboard/CommandCenter";
import FAQs from "@/pages/dashboard/FAQs";
import LogSetting from "@/pages/dashboard/LogSetting";
import ProfileSetting from "@/pages/settings";
import BetaUsers from "@/pages/dashboard/BetaUsers";
import { lazy, Suspense } from "react";

const CompliancePage = lazy(() => import("@/pages/dashboard/compliance"));
const PerformancePage = lazy(() => import("@/pages/dashboard/performance"));
const AnalyticsPage = lazy(() => import("@/pages/dashboard/analytics"));
const AutomationPage = lazy(() => import("@/pages/dashboard/automation"));
const SlaConfigPage = lazy(() => import("@/pages/dashboard/sla-config"));

const authRoutes = [
  { path: "login", element: <LoginPage /> },
  { path: "register", element: <RegisterPage /> },
  { path: "forgot-password", element: <ForgotPasswordPage /> },
  { path: "reset-password", element: <ResetPasswordPage /> },
  { path: "verify-email", element: <EmailVerificationPage /> },
];
const AppRoutes = () => {
  const isAgent = useIsAgentUser();
  return (
    <Routes>
      <Route path="/auth" element={<AuthLayout />}>
        {/* Redirecting `/auth` -> `/auth/login` */}
        <Route index element={<Navigate to="login" replace />} />

        {authRoutes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Route>
      <Route path="/" element={<HomePage />} />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        {isAgent ? (
          <Route index element={<DashboardHome />} />
        ) : (
          <Route index element={<CommandCenter />} />
        )}
        <Route path="leads" element={<DashboardLeads />} />
        <Route path="leads/info/:patientId" element={<LeadsInfo />} />
        <Route path="team" element={<Team />} />
        {!isAgent && <Route path="beta-users" element={<BetaUsers />} />}

        <Route path="performance" element={<Suspense fallback={null}><PerformancePage /></Suspense>} />
        {!isAgent && <Route path="analytics" element={<Suspense fallback={null}><AnalyticsPage /></Suspense>} />}
        {!isAgent && <Route path="automation" element={<Suspense fallback={null}><AutomationPage /></Suspense>} />}
        {!isAgent && <Route path="compliance" element={<Suspense fallback={null}><CompliancePage /></Suspense>} />}
        {!isAgent && <Route path="sla-config" element={<Suspense fallback={null}><SlaConfigPage /></Suspense>} />}

        <Route path="settings" element={<ProfileSetting />} />
        <Route path="faqs" element={<FAQs />} />
        {!isAgent && <Route path="logs" element={<LogSetting />} />}
      </Route>

      <Route path="*" element={<div>Not found</div>} />
    </Routes>
  );
};

export default AppRoutes;
