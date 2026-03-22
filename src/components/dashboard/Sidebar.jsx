import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Settings,
  HelpCircle,
  FileCheck,
  LucideLogOut,
  User,
  Shield,
  BarChart3,
  Brain,
  Zap,
  SlidersHorizontal,
} from "lucide-react";
import { useLogoutMutation } from "@/redux/apis/authApi";
import { useIsAgentUser } from "@/lib/utils";
import { useSelector } from "react-redux";

const navItems = [
  {
    to: "/dashboard",
    label: "Command Center",
    icon: LayoutDashboard,
  },
  { to: "/dashboard/logs", label: "Logs", icon: FileCheck, adminOnly: true },
  { to: "/dashboard/leads", label: "Leads", icon: FileCheck },
  { to: "/dashboard/team", label: "Team", icon: Users },
  { to: "/dashboard/performance", label: "Performance", icon: BarChart3 },
  { to: "/dashboard/analytics", label: "AI Analytics", icon: Brain, adminOnly: true },
  { to: "/dashboard/automation", label: "Automation", icon: Zap, adminOnly: true },
  { to: "/dashboard/compliance", label: "Compliance", icon: Shield, adminOnly: true },
  { to: "/dashboard/sla-config", label: "SLA Config", icon: SlidersHorizontal, adminOnly: true },
  { to: "/dashboard/beta-users", label: "Beta Users", icon: User, adminOnly: true },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
  { to: "/dashboard/faqs", label: "FAQs", icon: HelpCircle },
];
const DashboardSidebar = ({ isOpen: externalOpen, onClose }) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = externalOpen !== undefined ? externalOpen : internalOpen;
  const setIsOpen = onClose ? (val) => { if (!val) onClose(); else setInternalOpen(true); } : setInternalOpen;
  const { userData } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [logout] = useLogoutMutation();
  const isAgent = useIsAgentUser();

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      navigate("/auth/login");
    } catch (error) {
      // Error handling is centralized in onQueryStarted
      console.error("Logout failed:", error);
      // Even if logout API fails, we should still redirect to login
      navigate("/auth/login");
    }
  };

  return (
    <>
      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 h-screen w-64 bg-white z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static flex flex-col
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-1 px-4 py-4">
          <img
            src="/images/loop-iq.png"
            alt="LoopIQ Logo"
            className="h-11 w-auto"
          />
        </div>

        {/* Active user */}
        <div className="flex items-center gap-2 px-4 py-4">
          <div className="relative">
            <img
              src={userData?.avatar || "/images/default-avatar.png"}
              alt="user"
              className="h-11 w-11 rounded-full object-cover"
            />
            {/* Green Dot */}
            <span className="absolute bottom-0 right-0.5 w-3 h-3 bg-[#22CAAD] rounded-full border-2 border-white"></span>
          </div>
          <div>
            <h3 className="text-[#1D1F2C] font-bold">
              {userData?.name
                ? userData.name.charAt(0).toUpperCase() + userData.name.slice(1)
                : ""}
            </h3>
            <p className="text-[#4A4C56] text-sm capitalize">{userData?.role || "Agent"}</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-6 flex-1 overflow-y-auto flex flex-col gap-5">
          {navItems
            .filter((item) => {
              if (item.adminOnly && isAgent) return false;
              return true;
            })
            .map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-6 py-2 relative group
                 hover:bg-[#EBFAFF] transition-colors
                 ${
                   isActive
                     ? "text-brand-hyperlink font-semibold bg-[#EBFAFF]"
                     : "text-gray-600"
                 }`
                }
                end={to === "/dashboard"}
              >
                {({ isActive }) => (
                  <div className="flex gap-4 py-1 w-full items-center">
                    {isActive && (
                      <span className="absolute right-0 top-0 h-full w-1 bg-brand-hyperlink"></span>
                    )}
                    <Icon
                      size={20}
                      className={
                        isActive ? "text-brand-hyperlink" : "text-[#858D9D]"
                      }
                    />
                    {label}
                  </div>
                )}
              </NavLink>
            ))}
        </nav>

        {/* Logout */}
        <button
          className="flex items-center gap-4 text-red-500 mt-auto mb-6 cursor-pointer pl-6 self-start"
          onClick={handleLogout}
        >
          <LucideLogOut className="rotate-180" size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </>
  );
};

export default DashboardSidebar;
