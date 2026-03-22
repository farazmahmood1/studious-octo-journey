import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";

// Navigation Link Component
const NavLink = ({ to, label, onClick, isAnchor = false }) => {
  const isMobile = window.innerWidth < 768;
  const handleClick = (e) => {
    e.preventDefault();

    if (isAnchor) {
      const targetId = to.replace("#", "");
      const element = document.getElementById(targetId);

      if (element) {
        // Close sheet immediately, then scroll
        if (onClick) {
          onClick();
        }

        // Small delay to ensure sheet closes before scrolling
        setTimeout(
          () => {
            element.scrollIntoView({ behavior: "smooth" });
          },
          isMobile ? 300 : 50
        );
      } else {
        console.warn(`Element with id "${targetId}" not found`);
        if (onClick) onClick();
      }
    } else {
      if (onClick) onClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      className="font-medium text-gray-700 text-base lg:text-lg hover:text-brand-hyperlink hover:bg-gray-50 transition-colors duration-200 block py-3 px-4 lg:py-0 lg:px-0 text-left w-full rounded-md lg:rounded-none lg:w-auto"
    >
      {label}
    </button>
  );
};
const Header = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState(false);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  const navigationItems = [
    { to: "#product", label: "Product", isAnchor: true },
    { to: "#how-loopiq-works", label: "How LoopIQ Works", isAnchor: true },
    { to: "#outcomes", label: "Outcomes", isAnchor: true },
    { to: "#security", label: "Security", isAnchor: true },
  ];

  return (
    <header className="w-full py-3 lg:py-5 px-4 lg:px-8 relative z-50">
      <div className="w-full mx-auto">
        {/* White rounded card with shadow */}
        <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-white/20 py-2 px-4 flex items-center justify-between w-full">
          {/* Left side - Logo and Navigation */}
          <div className="flex items-center -ml-4">
            {/* Logo */}
            <button
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById("hero");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="flex items-center"
            >
              <img
                src="/images/logo.svg"
                alt="Loop IQ"
                className="h-8 lg:h-12 w-auto -mt-1.5"
              />
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8 xl:gap-10 ml-10">
              {navigationItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  label={item.label}
                  isAnchor={item.isAnchor}
                />
              ))}
            </div>
          </div>

          {/* Action Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="headerSecondary"
              size="lg"
              className="h-11 text-base font-semibold px-6 relative z-50"
              onClick={() => navigate("/auth/login")}
            >
              Get a demo
            </Button>
            <Button
              variant="headerPrimary"
              size="lg"
              className="h-11 text-base font-medium px-6  relative z-50"
              onClick={() => navigate("/auth/login")}
            >
              Start your free trial
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden flex items-center gap-2">
            {/* Mobile CTA Button */}
            <Button
              variant="headerPrimary"
              size="sm"
              className="h-9 text-sm font-medium px-5 relative z-50"
              onClick={() => navigate("/dashboard")}
            >
              Start trial
            </Button>

            {/* Mobile Menu Trigger */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 text-gray-700 hover:text-brand-hyperlink hover:bg-gray-100"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="px-6 py-4 w-2/3">
                <div className="flex flex-col h-full">
                  {/* Mobile Navigation */}
                  <nav className="flex flex-col gap-1 py-6 flex-1">
                    {navigationItems.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        label={item.label}
                        onClick={handleNavClick}
                        isAnchor={item.isAnchor}
                      />
                    ))}
                  </nav>

                  {/* Mobile Action Buttons */}
                  <div className="flex flex-col gap-3 pt-6">
                    <Button
                      variant="headerSecondary"
                      size="lg"
                      className="w-full h-12 text-base font-semibold relative z-50"
                      onClick={() => {
                        navigate("/dashboard");
                        handleNavClick();
                      }}
                    >
                      Get a demo
                    </Button>
                    <Button
                      variant="headerPrimary"
                      size="lg"
                      className="w-full h-12 text-base font-medium relative z-50"
                      onClick={() => {
                        navigate("/dashboard");
                        handleNavClick();
                      }}
                    >
                      Start your free trial
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
