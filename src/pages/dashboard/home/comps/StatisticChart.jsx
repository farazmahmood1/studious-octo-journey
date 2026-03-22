import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";
import ReactApexChart from "react-apexcharts";
import { useGetRevenueStatisticsAllMonthsQuery } from "@/redux/apis/agentDashboardApi";

// Statistic Chart Component
const StatisticChart = () => {
  // Fetch revenue statistics data
  const { data: revenueData } = useGetRevenueStatisticsAllMonthsQuery(undefined, {
    pollingInterval: 300000, // Refresh every 5 minutes
  });

  const state = React.useMemo(() => {
    // Use API data if available, otherwise use empty arrays
    const revenueDataArray = revenueData?.revenue_data || [];
    const salesDataArray = revenueData?.sales_data || [];
    const monthsArray = revenueData?.months || [];

    // Calculate dynamic y-axis max based on actual data
    const allData = [...revenueDataArray, ...salesDataArray];
    const maxValue = allData.length > 0 ? Math.max(...allData) : 1000;
    const dynamicMax = Math.ceil(maxValue * 1.1); // Add 10% padding

    return {
      series: [
        {
          name: "Revenue",
          data: revenueDataArray,
        },
        {
          name: "Sales",
          data: salesDataArray,
        },
      ],
      options: {
        chart: {
          height: 300,
          type: "area",
          background: "transparent",
          toolbar: {
            show: false,
          },
          zoom: {
            enabled: false,
          },
        },
        dataLabels: {
          enabled: false,
        },
        stroke: {
          curve: "smooth",
          width: 3,
          colors: ["#01339A", "#0499CB"],
        },
        fill: {
          type: "gradient",
          gradient: {
            shade: "light",
            type: "vertical",
            shadeIntensity: 0.3,
            gradientToColors: ["#0EA5E9", "#10B981"],
            inverseColors: false,
            opacityFrom: 0.8,
            opacityTo: 0.1,
            stops: [0, 100],
          },
        },
        colors: ["#01339A", "#0499CB"],
        grid: {
          show: true,
          borderColor: "#F1F5F9",
          strokeDashArray: 3,
          xaxis: {
            lines: {
              show: false,
            },
          },
          yaxis: {
            lines: {
              show: true,
            },
          },
        },
        xaxis: {
          categories: monthsArray,
          axisBorder: {
            show: false,
          },
          axisTicks: {
            show: false,
          },
          labels: {
            style: {
              colors: "#64748B",
              fontSize: "10px",
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
            },
          },
        },
        yaxis: {
          min: 0,
          max: dynamicMax,
          tickAmount: 7,
          axisBorder: {
            show: false,
          },
          axisTicks: {
            show: false,
          },
          labels: {
            style: {
              colors: "#64748B",
              fontSize: "10px",
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
            },
            formatter: function (val) {
              return val === 0 ? "$0" : `$${Math.round(val)}`;
            },
          },
        },
        tooltip: {
          enabled: true,
          shared: true,
          intersect: false,
          backgroundColor: "#1F2937",
          titleFontColor: "#FFFFFF",
          bodyFontColor: "#FFFFFF",
          borderColor: "#374151",
          borderWidth: 1,
          custom: function ({ series, dataPointIndex, w }) {
            const revenue = Math.round(series[0][dataPointIndex]);
            const sales = Math.round(series[1][dataPointIndex]);
            const month = w.globals.labels[dataPointIndex];

            return `
              <div style="background: #1F2937; padding: 12px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
                <div style="color: #FFFFFF; font-weight: 600; margin-bottom: 8px;">Month ${month} Performance</div>
                <div style="display: flex; flex-direction: column; gap: 4px;">
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 8px; height: 8px; border-radius: 50%; background: #01339A;"></div>
                    <span style="color: #FFFFFF; font-size: 14px;">Revenue: $${revenue}</span>
                  </div>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 8px; height: 8px; border-radius: 50%; background: #0499CB;"></div>
                    <span style="color: #FFFFFF; font-size: 14px;">Sales: $${sales}</span>
                  </div>
                </div>
              </div>
            `;
          },
        },
        legend: {
          show: false,
        },
        markers: {
          size: 0,
          hover: {
            size: 6,
          },
        },
      },
    };
  }, [revenueData]);
  return (
    <Card className="border-none shadow-none">
      <CardHeader className="flex flex-row items-center justify-between px-6 py-4">
        <div>
          <CardTitle className="text-xl font-bold text-gray-800">
            Statistic
          </CardTitle>
          <p className="text-sm text-gray-500">Revenue and Sales</p>
        </div>
        {/* Legend */}
        <div className="flex flex-col items-start justify-center space-y-1 mt-2">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-[#01339A] rounded-full"></div>
            <span className="text-xs text-gray-600">Revenue (All)</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-brand-hyperlink rounded-full"></div>
            <span className="text-xs text-gray-600">Sales (Approved)</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-2 py-0">
        {revenueData?.revenue_data?.length > 0 ? (
          <ReactApexChart
            options={state.options}
            series={state.series}
            type="area"
            height={256}
            width="100%"
          />
        ) : (
          <div className="flex items-center justify-center h-[256px] text-gray-400 text-sm">
            No revenue data available yet
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StatisticChart;
