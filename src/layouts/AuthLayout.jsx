import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const AuthLayout = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  console.log(isAuthenticated);
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex font-sans">
      {/* Left side - Medical network image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src="/images/auth.png"
          alt="Medical professional with network connections"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side - Auth forms */}
      <div className="flex-1 lg:w-1/2">
        <div className="min-h-screen flex flex-col">
          {/* Header */}
          <div className="-ml-4 p-4">
            <img src="/images/loop-iq.png" alt="LoopIQ" className="h-10" />
          </div>

          {/* Main content */}
          <div className="flex-1 flex items-center justify-center">
            <div className="w-full max-w-[26.5rem] p-4 lg:p-0">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
