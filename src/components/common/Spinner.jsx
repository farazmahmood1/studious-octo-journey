import React from "react";

const Spinner = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-sm">
      <div className="flex flex-col items-center justify-center space-y-8">
        {/* Container for logo and ripples */}
        <div className="relative w-[5.5rem] h-[5.5rem] flex items-center justify-center">
          {/* Logo - centered within the container */}
          <div className="relative z-10 w-24 h-24">
            <img
              src="/images/doc-health.png"
              alt="PenginSign"
              className="w-full h-full"
            />
          </div>

          {/* Ripple effects - now properly centered */}
          <div className="absolute inset-0 w-[5.5rem] h-[5.5rem] border-2 border-primary/80 rounded-full animate-ping" />
          <div
            className="absolute inset-0 w-[5.5rem] h-[5.5rem] border-2 border-primary rounded-full animate-ping"
            style={{ animationDelay: "0.3s" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Spinner;
