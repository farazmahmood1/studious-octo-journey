import { useState, Suspense } from "react";
import DashboardHeader from "@/components/dashboard/Header";
import DashboardSidebar from "@/components/dashboard/Sidebar";
import { Outlet } from "react-router-dom";
import useWebSocketNotifications from "@/hooks/useWebSocketNotifications";

export default function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  useWebSocketNotifications();

  return (
    <div className="flex min-h-screen">
      <div className="fixed top-0 left-0 h-screen z-50">
        <DashboardSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 lg:hidden z-40"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col lg:ml-64 overflow-x-hidden">
        <div className="fixed top-0 left-0 right-0 lg:left-64 z-40 ">
          <DashboardHeader onMenuClick={() => setIsSidebarOpen(true)} />
        </div>

        <main className="flex-1 bg-[#f2f9ff] px-6 md:px-8 py-4 overflow-y-auto mt-16 ">
          <Suspense
            fallback={<p className="text-md font-medium loading-text"></p>}
          >
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
