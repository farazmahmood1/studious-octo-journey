import React from "react";

const BackgroundShapes = () => {
  return (
    <>
      {/* Top-right shapes */}
      <div className="absolute top-0 w-[590px] h-[455px]  right-14 pointer-events-none z-0">
        <img
          src="/images/home-shapes.svg"
          alt="Background shapes"
          className="absolute top-0 right-0 h-full w-full"
        />
      </div>
    </>
  );
};

export default BackgroundShapes;
