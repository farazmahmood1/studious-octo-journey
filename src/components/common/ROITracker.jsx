import React from "react";
import JqxGauge from "jqwidgets-scripts/jqwidgets-react-tsx/jqxgauge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { MoreHorizontal } from "lucide-react";
import { Button } from "../ui/button";
import { useGetRevenueStatisticsTodayQuery } from "../../redux/apis/agentDashboardApi";

const ROITracker = ({
  roiValue = 30,
  currency = "pkr",
  isHeader = true,
  width = 300,
  height = 300,
}) => {
  // Fetch today's revenue statistics
  const { data: revenueData, isLoading } = useGetRevenueStatisticsTodayQuery(undefined, {
    pollingInterval: 30000, // Refresh every 30 seconds
  });

  const displayValue =
    revenueData?.total_revenue != null
      ? Math.floor(revenueData.total_revenue)
      : roiValue;
  const ranges = [
    {
      startValue: 0,
      endValue: 2500,
      style: { fill: "#e0f2fe", stroke: "#e0f2fe" },
      endWidth: 8,
      startWidth: 8,
    },
    {
      startValue: 2500,
      endValue: 5000,
      style: { fill: "#7dd3fc", stroke: "#7dd3fc" },
      endWidth: 12,
      startWidth: 8,
    },
    {
      startValue: 5000,
      endValue: 7500,
      style: { fill: "#0ea5e9", stroke: "#0ea5e9" },
      endWidth: 16,
      startWidth: 12,
    },
    {
      startValue: 7500,
      endValue: 10000,
      style: { fill: "#0284c7", stroke: "#0284c7" },
      endWidth: 18,
      startWidth: 16,
    },
  ];

  const ticksMinor = { interval: 500, size: "5%" };
  const ticksMajor = { interval: 2000, size: "9%" };

  return (
    <Card className="border-none shadow-none">
      {isHeader && (
        <CardHeader className="px-6 py-4 mb-1.5">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl font-semibold text-gray-900">
                ROI Tracker
              </CardTitle>
            </div>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm text-gray-500 ">
            We are glad to have you onboard. Here is your quick start guide to
            setup the system{" "}
          </p>
        </CardHeader>
      )}
      <CardContent>
        <div className="flex justify-center">
          <div style={{ position: "relative" }}>
            {!isLoading && (
              <JqxGauge
                style={{ float: "left" }}
                value={displayValue}
                min={0}
                max={10000}
                colorScheme={"scheme02"}
                animationDuration={1200}
                ranges={ranges}
                ticksMinor={ticksMinor}
                ticksMajor={ticksMajor}
                width={width}
                height={height}
                border={{
                  size: "5%",
                  style: { fill: "#f0f9ff", stroke: "#0ea5e9" },
                  visible: true,
                }}
                cap={{
                  size: "8%",
                  style: { fill: "#ffffff", stroke: "#0ea5e9", strokeWidth: 3 },
                }}
                pointer={{
                  pointerType: "default",
                  style: { fill: "#0284c7", stroke: "#0ea5e9", strokeWidth: 2 },
                }}
                labels={{ interval: 2000 }}
              />
            )}
            <div
              id="roiGaugeValue"
              style={{
                position: "absolute",
                top: 205,
                left: "50%",
                transform: "translateX(-50%)",
                fontFamily: "Sans-Serif",
                textAlign: "center",
                fontSize: 44,
                fontWeight: "bold",
                width: 140,
                height: 60,
                color: "#0499CB",
              }}
            >
              {currency}
              {isLoading ? "..." : displayValue}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ROITracker;
