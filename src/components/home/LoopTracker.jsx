import React, { useState, useMemo, useRef, useEffect } from "react";
import { CardContent } from "@/components/ui/card";

const formatNumber = (num) => new Intl.NumberFormat("en-US").format(num);

const LoopTracker = ({
  data,
  isInView,
  showValue = true,
  width = 900,
  strokeWidth = 80,
}) => {
  const pathRef = useRef(null);
  const [textAttributes, setTextAttributes] = useState([]);
  const [activePopover, setActivePopover] = useState(null);

  const height = strokeWidth * 3;
  const radius = height / 2;
  const straightSectionWidth = width - 2 * radius;
  const innerRadius = radius - strokeWidth / 2;

  const pathD = `M ${radius}, ${
    strokeWidth / 2
  } h ${straightSectionWidth}a ${innerRadius},${innerRadius} 0 0 1 0,${
    height - strokeWidth
  }h -${straightSectionWidth}a ${innerRadius},${innerRadius} 0 0 1 0,-${
    height - strokeWidth
  }Z`;

  useEffect(() => {
    const pathElement = pathRef.current;
    if (!pathElement) return;

    const totalLength = pathElement.getTotalLength();
    if (totalLength === 0) return;

    const totalValue = data.reduce((sum, item) => sum + item.value, 0);
    let cumulativeLength = 0;

    const attributes = data.map((segment) => {
      const percentage = totalValue > 0 ? segment.value / totalValue : 0;
      const segmentLength = percentage * totalLength;
      const textOffset = cumulativeLength + segmentLength / 2;
      cumulativeLength += segmentLength;
      const { x, y } = pathElement.getPointAtLength(textOffset);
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
  }, [data, width, strokeWidth, pathD, radius]);

  const segments = useMemo(() => {
    const pathElement = pathRef.current;
    if (!pathElement) return [];
    const totalLength = pathElement.getTotalLength();
    if (totalLength === 0) return [];

    const total = data.reduce((sum, item) => sum + item.value, 0);
    let cumulativeLength = 0;

    return data.map((item) => {
      const percentage = total > 0 ? item.value / total : 0;
      const segmentLength = percentage * totalLength;
      const offset = cumulativeLength;
      cumulativeLength += segmentLength;
      return { ...item, segmentLength, offset, totalLength };
    });
  }, [data]);

  const handleSegmentMouseEnter = (event, segmentData) => {
    const textAttr = textAttributes.find(
      (attr) => attr.label === segmentData.label
    );
    if (textAttr && segmentData.popoverContent) {
      setActivePopover({
        content: segmentData.popoverContent,
        x: textAttr.segmentCenterX,
        y: textAttr.segmentCenterY,
      });
    }
  };

  const handleSegmentMouseLeave = () => {
    setActivePopover(null);
  };

  return (
    <div className="p-0 lg:ps-18 lg:pe-18 lg:pt-8 lg:pb-8">
      <CardContent className="relative">
        <svg width="100%" viewBox={`0 0 ${width} ${height}`}>
          <path id="trackerPath" d={pathD} fill="none" ref={pathRef} />
          <path
            d={pathD}
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth={strokeWidth}
          />
          {segments.map((segment) => (
            <path
              key={segment.label}
              d={pathD}
              fill="none"
              stroke={segment.color}
              strokeWidth={strokeWidth}
              strokeDasharray={
                isInView
                  ? `${segment.segmentLength} ${segment.totalLength}`
                  : `0 ${segment.totalLength}`
              }
              strokeDashoffset={-segment.offset}
              strokeLinecap="butt"
              className="cursor-pointer"
              onMouseEnter={(e) => handleSegmentMouseEnter(e, segment)}
              onMouseLeave={handleSegmentMouseLeave}
              style={{
                transition:
                  "stroke-dasharray 0.8s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s",
                // transitionDelay: `${
                //   1000 + (segment.offset / segment.totalLength) * 300
                // }ms`,
                transitionDelay: "0ms",

                opacity: 1,
              }}
              onMouseOver={(e) => (e.currentTarget.style.opacity = 0.8)}
              onMouseOut={(e) => (e.currentTarget.style.opacity = 1)}
            />
          ))}
          {textAttributes.map((attr) => (
            <text
              key={`${attr.label}-text`}
              x={attr.x}
              y={attr.y}
              transform={`rotate(${attr.rotation}, ${attr.x}, ${attr.y})`}
              textAnchor="middle"
              dominantBaseline="middle"
              className="pointer-events-none select-none"
            >
              {attr.label === "Closed & Logged" ? (
                <>
                  <tspan
                    className="font-semibold fill-white"
                    style={{ fontSize: "12px" }}
                    dy={showValue ? "-0.8em" : 0}
                  >
                    Closed &
                  </tspan>
                  <tspan
                    className="font-semibold fill-white"
                    style={{ fontSize: "12px" }}
                    x={attr.x}
                    dy="1.2em"
                  >
                    Logged
                  </tspan>
                </>
              ) : (
                <tspan
                  className="text-sm font-semibold fill-white"
                  style={{ fontSize: "12px" }}
                  dy={showValue ? "-0.6em" : 0}
                >
                  {attr.label}
                </tspan>
              )}

              {showValue && (
                <tspan
                  className="font-bold fill-white"
                  style={{ fontSize: "14px" }}
                  x={attr.x}
                  dy="1.4em"
                >
                  {formatNumber(attr.value)}
                </tspan>
              )}
            </text>
          ))}
        </svg>

        {activePopover && activePopover.content && (
          <div
            className="absolute z-50 w-60 p-4 bg-popover text-popover-foreground rounded-md shadow-lg"
            style={{
              left: activePopover.x,
              top: activePopover.y,
              transform: `translate(-50%, calc(-100% - ${
                strokeWidth / 2 + 10
              }px))`,
              pointerEvents: "none",
            }}
          >
            <h4 className="font-bold leading-none text-md mb-2">
              {activePopover.content.title}
            </h4>
            <p className="text-sm text-muted-foreground">
              {activePopover.content.description}
            </p>
          </div>
        )}
      </CardContent>
    </div>
  );
};

export default LoopTracker;
