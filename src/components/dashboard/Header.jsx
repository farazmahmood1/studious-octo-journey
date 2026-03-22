import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import { useIsAgentUser } from "@/lib/utils";
import { Menu, Moon, Search, Sun } from "lucide-react";
import NotificationsBell from "../notifications/NotificationsBell";
import { Input } from "../ui/input";

export function AgentSelect() {
  const isAgentMode = useIsAgentUser();
  return (
    <Button
      variant={isAgentMode ? "auth" : "outline"}
      className="w-[200px] justify-center"
    >
      {isAgentMode ? "Agent Mode" : "Admin Mode"}
    </Button>
  );
}

const DashboardHeader = ({ onMenuClick }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="bg-[#f2f9ff] px-4 lg:px-8">
      <div className="py-4 flex items-center justify-between gap-4">
        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          onClick={onMenuClick}
        >
          <Menu className="h-6 w-6 text-gray-600" />
        </button>

        <div className="relative flex-1 max-w-xs sm:max-w-md lg:max-w-full mr-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search"
            className="h-10 w-full pl-10 border-none focus:ring-0 focus:outline-none"
          />
        </div>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? (
            <Sun className="h-5 w-5 text-amber-400" />
          ) : (
            <Moon className="h-5 w-5 text-gray-600" />
          )}
        </button>

        <NotificationsBell />

        <div className="hidden sm:block">
          <AgentSelect />
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
