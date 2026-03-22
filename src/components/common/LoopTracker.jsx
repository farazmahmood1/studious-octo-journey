import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";

const formatNumber = (num) => new Intl.NumberFormat("en-US").format(num);

const LoopTracker = ({
  data,
  isHeader = true,
  width: initialWidth = 900,
  strokeWidth: initialStrokeWidth = 80,
  highlightLabel,
  showTotal = false,
}) => {
  console.log(highlightLabel);
  const pathRef = useRef(null);
  const [textAttributes, setTextAttributes] = useState([]);
  const [activePopover, setActivePopover] = useState(null);
  const [isAnimated, setIsAnimated] = useState(false);
  const [dimensions, setDimensions] = useState({
    width: initialWidth,
    strokeWidth: initialStrokeWidth,
  });
  const [segments, setSegments] = useState([]);
  const [pathData, setPathData] = useState({ pathD: "", height: 0, radius: 0 });

  // Responsive dimensions
  useEffect(() => {
    const updateDimensions = () => {
      const screenWidth = window.innerWidth;
      let newWidth, newStrokeWidth;

      if (screenWidth < 640) {
        // Mobile
        newWidth = Math.min(screenWidth - 80, 800);
        newStrokeWidth = 80;
      } else {
        // Desktop
        newWidth = initialWidth;
        newStrokeWidth = initialStrokeWidth;
      }

      const newHeight = newStrokeWidth * 3;
      const newRadius = newHeight / 2;
      const straightSectionWidth = newWidth - 2 * newRadius;
      const innerRadius = newRadius - newStrokeWidth / 2;

      const newPathD = `M ${newRadius}, ${
        newStrokeWidth / 2
      } h ${straightSectionWidth}a ${innerRadius},${innerRadius} 0 0 1 0,${
        newHeight - newStrokeWidth
      }h -${straightSectionWidth}a ${innerRadius},${innerRadius} 0 0 1 0,-${
        newHeight - newStrokeWidth
      }Z`;

      setDimensions({ width: newWidth, strokeWidth: newStrokeWidth });
      setPathData({ pathD: newPathD, height: newHeight, radius: newRadius });
      setIsAnimated(false);
      setTimeout(() => setIsAnimated(true), 150);
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, [initialWidth, initialStrokeWidth]);

  const { width, strokeWidth } = dimensions;
  const { pathD, height, radius } = pathData;

  // Close popover when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (activePopover && window.innerWidth < 768) {
        const popover = event.target.closest(".absolute.z-50");
        if (!popover) {
          setActivePopover(null);
        }
      }
    };

    if (activePopover) {
      document.addEventListener("touchstart", handleClickOutside);
      return () =>
        document.removeEventListener("touchstart", handleClickOutside);
    }
  }, [activePopover]);

  useEffect(() => {
    const animationTimeout = setTimeout(() => {
      setIsAnimated(true);
    }, 100);
    return () => clearTimeout(animationTimeout);
  }, [pathD]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const pathElement = pathRef.current;
      if (!pathElement || segments.length === 0) return;
      const totalLength = pathElement.getTotalLength();
      if (totalLength === 0) return;

      const placedPoints = [];

      // Use the actual calculated segments from the segments state
      const attributes = segments.map((segment) => {
        // Calculate text position at the center of the actual segment
        const textOffset = segment.offset + segment.segmentLength / 2;
        let { x, y } = pathElement.getPointAtLength(textOffset);

        const minDistance = 14;
        for (let i = 0; i < placedPoints.length; i++) {
          const prev = placedPoints[i];
          const dx = x - prev.x;
          const dy = y - prev.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < minDistance) {
            y += minDistance - distance + 5;
          }
        }

        placedPoints.push({ x, y });

        return {
          label: segment.label,
          value: segment.value,
          x,
          y,
          rotation: 0,
          popoverContent: segment.popoverContent || null,
          segmentCenterX: x,
          segmentCenterY: y,
        };
      });

      setTextAttributes(attributes);
    }, 50);

    return () => clearTimeout(timeoutId);
  }, [segments, pathD]);

  useEffect(() => {
    if (!pathD) return;

    const calculateSegments = () => {
      const pathElement = pathRef.current;
      if (!pathElement) return;

      const totalLength = pathElement.getTotalLength();
      if (totalLength === 0) return;

      const screenWidth = window.innerWidth;

      let MIN_SEGMENT_PX;
      if (screenWidth < 540) {
        MIN_SEGMENT_PX = 60;
      } else {
        MIN_SEGMENT_PX = 120;
      }
      const minSegmentLength = (MIN_SEGMENT_PX / width) * totalLength;

      // Count zero-value items
      const zeroValueCount = data.filter((item) => item.value === 0).length;
      const totalMinSpace = zeroValueCount * minSegmentLength;

      // Available length for actual values
      const availableLength = totalLength - totalMinSpace;
      const total = data.reduce((sum, item) => sum + item.value, 0);

      let cumulativeLength = 0;

      const calculatedSegments = data.map((item) => {
        let segmentLength;

        if (item.value === 0) {
          // Zero value items get minimum space
          segmentLength = minSegmentLength;
        } else {
          // Non-zero items share the remaining space proportionally
          const percentage = total > 0 ? item.value / total : 0;
          segmentLength = percentage * availableLength;
        }

        const offset = cumulativeLength;
        cumulativeLength += segmentLength;
        return { ...item, segmentLength, offset, totalLength };
      });

      setSegments(calculatedSegments);
    };

    const timeoutId = setTimeout(calculateSegments, 50);
    return () => clearTimeout(timeoutId);
  }, [data, pathD, width]);

  const handleSegmentMouseEnter = (event, segmentData) => {
    const textAttr = textAttributes.find(
      (attr) => attr.label === segmentData.label
    );
    if (textAttr && segmentData.popoverContent) {
      setActivePopover({
        content: segmentData.popoverContent,
        x: textAttr.segmentCenterX,
        y: textAttr.segmentCenterY,
        activeLabel: segmentData.label,
      });
    }
  };

  const handleSegmentMouseLeave = () => {
    setActivePopover(null);
  };

  const handleSegmentTouch = (event, segmentData) => {
    event.preventDefault();
    const textAttr = textAttributes.find(
      (attr) => attr.label === segmentData.label
    );
    if (textAttr && segmentData.popoverContent) {
      if (activePopover && activePopover.activeLabel === segmentData.label) {
        setActivePopover(null);
      } else {
        setActivePopover({
          content: segmentData.popoverContent,
          x: textAttr.segmentCenterX,
          y: textAttr.segmentCenterY,
          activeLabel: segmentData.label,
        });
      }
    }
  };

  return (
    <div>
      <Card className="mb-6 border-none shadow-none">
        {isHeader && (
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Loop Tracker
                </h3>
                <p className="text-sm text-gray-500">Based on Status</p>
              </div>
            </div>
          </div>
        )}
        <div className="p-4 sm:p-6 md:p-8 lg:p-18">
          <CardContent className="relative">
            <svg
              width="100%"
              viewBox={`0 0 ${width} ${height}`}
              style={{ maxWidth: "100%", aspectRatio: `${width}/${height}` }}
            >
              <defs>
                <filter
                  id="segment-glow"
                  x="-60%"
                  y="-60%"
                  width="220%"
                  height="220%"
                >
                  <feComponentTransfer
                    color-interpolation-filters="sRGB"
                    result="bright"
                  >
                    <feFuncR type="linear" slope="1.3" intercept="0.08" />
                    <feFuncG type="linear" slope="1.3" intercept="0.08" />
                    <feFuncB type="linear" slope="1.3" intercept="0.08" />
                    <feFuncA type="linear" slope="1.1" />
                  </feComponentTransfer>
                  <feGaussianBlur in="bright" stdDeviation="8" result="glow" />
                  <feMerge>
                    <feMergeNode in="glow" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path id="trackerPath" d={pathD} fill="none" ref={pathRef} />
              <path
                d={pathD}
                fill="none"
                stroke="hsl(var(--border))"
                strokeWidth={strokeWidth}
              />

              {segments.length > 0 &&
                segments.map((segment) => {
                  const isHighlighted = Boolean(
                    highlightLabel &&
                      String(segment.label).toLowerCase() ===
                        String(highlightLabel).toLowerCase()
                  );

                  return (
                    <g key={segment.label}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke={segment.color}
                        strokeWidth={strokeWidth}
                        strokeDasharray={
                          isAnimated
                            ? `${segment.segmentLength} ${segment.totalLength}`
                            : `0 ${segment.totalLength}`
                        }
                        strokeDashoffset={-segment.offset}
                        strokeLinecap="butt"
                        className="cursor-pointer select-none"
                        onMouseEnter={(e) =>
                          handleSegmentMouseEnter(e, segment)
                        }
                        onMouseLeave={handleSegmentMouseLeave}
                        onTouchStart={(e) => handleSegmentTouch(e, segment)}
                        style={{
                          transition:
                            "stroke-dasharray 0.8s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s",
                          transitionDelay: isAnimated
                            ? `${
                                (segment.offset / segment.totalLength) * 300
                              }ms`
                            : "0ms",
                          opacity: highlightLabel
                            ? isHighlighted
                              ? 1
                              : 0.25
                            : 1,
                        }}
                        onMouseOver={(e) => {
                          if (!highlightLabel || isHighlighted) {
                            e.currentTarget.style.opacity = 0.8;
                          }
                        }}
                        onMouseOut={(e) => {
                          if (!highlightLabel || isHighlighted) {
                            e.currentTarget.style.opacity = 1;
                          }
                        }}
                      />

                      {highlightLabel && isHighlighted && (
                        <>
                          <path
                            d={pathD}
                            fill="none"
                            stroke={segment.color}
                            strokeWidth={Math.max(
                              strokeWidth * 1,
                              strokeWidth * 1
                            )}
                            strokeDasharray={`${segment.segmentLength} ${segment.totalLength}`}
                            strokeDashoffset={-segment.offset}
                            strokeLinecap="butt"
                            filter="url(#segment-glow)"
                            style={{ opacity: 0.92 }}
                          />
                          <path
                            d={pathD}
                            fill="none"
                            stroke={segment.color}
                            strokeWidth={strokeWidth}
                            strokeDasharray={`${segment.segmentLength} ${segment.totalLength}`}
                            strokeDashoffset={-segment.offset}
                            strokeLinecap="butt"
                            filter="url(#segment-glow)"
                            style={{ opacity: 100 }}
                          />
                          <path
                            d={pathD}
                            fill="none"
                            stroke={segment.color}
                            strokeDasharray={`${segment.segmentLength} ${segment.totalLength}`}
                            strokeDashoffset={-segment.offset}
                            strokeLinecap="round"
                            style={{ opacity: 0.98 }}
                          />
                        </>
                      )}
                    </g>
                  );
                })}

              {textAttributes.length > 0 &&
                textAttributes.map((attr) => (
                  <text
                    key={`${attr.label}-text`}
                    x={attr.x}
                    y={attr.y}
                    transform={`rotate(${attr.rotation}, ${attr.x}, ${attr.y})`}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="pointer-events-none select-none"
                  >
                    <tspan
                      className={`text-xs sm:text-sm ${
                        width < 500 ? "font-semibold" : "font-medium"
                      } fill-white`}
                      style={{
                        fontSize: width < 500 ? "10px" : "12px",
                        textShadow: "1px 1px 2px rgba(0,0,0,0.7)",
                      }}
                    >
                      {width < 500 ? attr.label.split(" ")[0] : attr.label}
                    </tspan>

                    <tspan
                      className={`${
                        width < 500 ? "font-bold" : "font-semibold"
                      } fill-white`}
                      style={{
                        fontSize: width < 500 ? "12px" : "14px",
                        textShadow: "1px 1px 2px rgba(0,0,0,0.7)",
                      }}
                      dx="6"
                      horizontal
                      spacing
                    >
                      {formatNumber(attr.value)}
                    </tspan>
                  </text>
                ))}
            </svg>

            {activePopover && activePopover.content && (
              <div
                className="absolute z-50 w-48 sm:w-56 p-3 bg-popover text-popover-foreground border rounded-md shadow-lg max-w-[90vw] pointer-events-none"
                style={{
                  left: Math.max(10, Math.min(activePopover.x, width - 200)),
                  top: activePopover.y,
                  transform: `translate(-50%, calc(-100% - ${
                    strokeWidth / 2 + 10
                  }px))`,
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium leading-none text-sm sm:text-base">
                    {activePopover.content.title}
                  </h4>
                  <button
                    onClick={() => setActivePopover(null)}
                    className="text-gray-400 hover:text-gray-600 text-lg leading-none"
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>
                <table className="w-full text-xs sm:text-sm">
                  <tbody>
                    {activePopover.content.items.map((item, index) => (
                      <tr key={index}>
                        <td className="py-0.5 pr-2 sm:pr-4">{item.label}</td>
                        <td className="py-0.5 text-right">{item.value}</td>
                      </tr>
                    ))}
                    {showTotal && (
                      <tr className="border-t">
                        <td className="pt-1.5 pr-2 sm:pr-4 font-semibold">
                          Total
                        </td>
                        <td className="pt-1.5 text-right font-bold">
                          {activePopover.content.total}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </div>
      </Card>
    </div>
  );
};

export default LoopTracker;
