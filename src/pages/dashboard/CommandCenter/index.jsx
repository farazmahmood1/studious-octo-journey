import ROITracker from "@/components/common/ROITracker";
import KpiCards from "@/components/dashboard/KpiCards";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getLocalDateString } from "@/lib/utils";
import {
  useGetAdminDashboardQuery,
  useLazyGetAdminRevenueQuery,
} from "@/redux/apis/adminApi";
import { useGetRevenueStatisticsAllMonthsQuery } from "@/redux/apis/agentDashboardApi";
import { useGetTransactionsQuery } from "@/redux/apis/transactionsApi";
import dayjs from "dayjs";
import { Calendar, Download } from "lucide-react";
import React, { useEffect } from "react";
import { CSVLink } from "react-csv";

const CommandCenter = () => {
  const { data: adminDashboardData, error: adminDashboardError } =
    useGetAdminDashboardQuery();

  useEffect(() => {
    if (adminDashboardData) {
      console.log("Admin Dashboard API Results:", adminDashboardData);
    }
    if (adminDashboardError) {
      console.log("Admin Dashboard API Error:", adminDashboardError);
    }
  }, [adminDashboardData, adminDashboardError]);
  const data = [
    {
      icon: "$",
      title: "Current Clinic",
      subtitle: "(50 providers)",
      value: "$1.4M",
      yearly: "$1.4M/year",
    },
    {
      icon: "$",
      title: "1000 Clinics",
      subtitle: "",
      value: "$28M",
      yearly: "$28M/year",
    },
    {
      icon: "$",
      title: "Nationwide",
      subtitle: "",
      value: "$3B",
      yearly: "$3B+ Potential/year",
    },
  ];

  const roiData = {
    roiValue: 30,
    currency: "$",
    outerProgress: 70,
    middleProgress: 60,
    innerProgress: 50,
    indicators: [
      { value: 40, position: "top" },
      { value: 60, position: "right-top" },
      { value: 50, position: "right-bottom" },
    ],
    sideMarkers: 4,
  };

  const { data: getBillableData, isLoading } = useGetTransactionsQuery({});
  console.log(getBillableData);

  const todayLocal = getLocalDateString();

  const [startDate, setStartDate] = React.useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return getLocalDateString(d);
  });

  const [endDate, setEndDate] = React.useState(todayLocal);

  const [getRevenue, { data: revenueData }] = useLazyGetAdminRevenueQuery();

  useEffect(() => {
    if (startDate && endDate) {
      getRevenue({
        start_date: startDate,
        end_date: endDate,
      });
    }
  }, [getRevenue, startDate, endDate]);
  const formatDateDisplay = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const { data: allMonthRevenue } = useGetRevenueStatisticsAllMonthsQuery();
  const csvData = allMonthRevenue
    ? [
        ["Month", "Revenue", "Sales"], // 👈 CSV Header
        ...allMonthRevenue.months.map((month, index) => [
          month,
          allMonthRevenue.revenue_data[index],
          allMonthRevenue.sales_data[index],
        ]),
        [],
        ["Total Revenue", allMonthRevenue.total_revenue],
        ["Average Monthly Revenue", allMonthRevenue.average_monthly_revenue],
        ["Total Months", allMonthRevenue.total_months],
      ]
    : [];
  return (
    <div>
      <KpiCards />
      <div className="ml-2 flex flex-col md:flex-row gap-3 place-content-end">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-fit bg-white flex items-center gap-2"
            >
              <Calendar className="h-4 w-4" />
              {formatDateDisplay(startDate)} - {formatDateDisplay(endDate)}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-4" align="end">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  max={todayLocal}
                  onChange={(e) => {
                    const chosen = e.target.value;
                    setStartDate(chosen > todayLocal ? todayLocal : chosen);
                    if (endDate < chosen) {
                      setEndDate(chosen);
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  min={startDate}
                  max={todayLocal}
                  onChange={(e) => {
                    const chosen = e.target.value;
                    if (chosen < startDate) {
                      setEndDate(startDate);
                    } else {
                      setEndDate(chosen);
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <CSVLink filename="dashboard_export.csv" data={csvData} target="_blank">
          <Button
            variant="outline"
            className="flex items-center gap-2 border-input"
            disabled={isLoading || !allMonthRevenue}
          >
            <Download className="h-4 w-4" />
            Export
          </Button>
        </CSVLink>
      </div>

      <div className="bg-white py-8 md:py-12 flex flex-col sm:flex-row items-center justify-center overflow-hidden rounded-2xl my-6 px-4 sm:px-0 ">
        <div className="flex justify-center sm:justify-start flex-[0.4] mb-6 sm:mb-0 sm:ml-8 md:pl-15">
          <div className="flex items-center justify-center p-4 bg-brand-hyperlink rounded-2xl w-20 h-20 sm:w-24 sm:h-24">
            <span className="flex items-center justify-center text-2xl sm:text-3xl font-bold h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-white text-white">
              $
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 text-center sm:text-left relative flex items-center justify-center sm:justify-start">
          {/* Blue Blur Circle - Behind */}
          <div className="absolute -inset-y-6 flex justify-center sm:justify-start">
            <div className="w-48 h-36 sm:w-64 sm:h-37 bg-brand-hyperlink/55 rounded-full blur-2xl opacity-30"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center">
            <p className="text-brand-text-dark font-semibold tracking-wide pb-2 sm:pb-3 text-lg sm:text-base">
              Total Revenue Captured from{" "}
              {revenueData?.date_range?.start_date || ""} to{" "}
              {revenueData?.date_range?.end_date || ""}
            </p>
            <h1 className="text-3xl sm:text-5xl text-brand-hyperlink font-bold">
              ${Math.trunc(revenueData?.total_revenue) || 0}
            </h1>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 sm:grid-cols-1 gap-2">
        {/* left */}
        <div className="bg-white p-6 flex flex-col rounded-2xl justify-center">
          <div className="flex flex-col">
            <h1 className="font-semibold">Status Qua</h1>
            <p className="text-brand-text-muted text-sm">
              actuall figure they can earn
            </p>
            <p className="text-brand-text-dark font-semibold text-right">
              127% ROI
            </p>
          </div>
          <div className="h-6 w-full bg-brand-blue-light rounded-full">
            <div className="h-6 w-[80%] rounded-full bg-gradient-to-r from-sky-300 to-teal-900"></div>
          </div>

          <div className="flex flex-col mt-5">
            <h1 className="font-semibold">Loop IQ</h1>
            <p className="text-brand-text-muted text-sm">
              how much they are earning right now
            </p>
            <p className="text-brand-text-dark font-semibold text-right">
              178% ROI
            </p>
          </div>
          <div className="h-6 w-full bg-brand-blue-light rounded-full">
            <div className="h-6 w-[70%] rounded-full bg-gradient-to-r from-sky-300 to-teal-900"></div>
          </div>
        </div>

        {/* right side */}
        <div className="bg-white p-6 rounded-2xl">
          <div className="mb-4">
            <h1 className="text-brand-text-dark font-semibold text-lg ">
              Scalability Projection
            </h1>
            <p className="text-brand-text-muted font-normal">
              Revenue potential
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4">
            {data.map((item, index) => (
              <div
                key={index}
                className="border-2 bg-brand-hyperlink-bg/60 border-brand-hyperlink text-center rounded-2xl py-4 flex flex-col"
              >
                {/* Icon */}
                <p className="text-brand-hyperlink border-2 font-bold border-brand-hyperlink flex items-center justify-center h-9 w-9 mb-1  mx-auto rounded-full">
                  {item.icon}
                </p>

                {/* Title */}
                <div>
                  <h3 className="font-semibold text-sm text-brand-text-dark">
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-text-dark min-h-4">
                    {item.subtitle || ""}
                  </p>
                </div>

                {/* Value */}
                <div className="mt-0.5">
                  <p className="text-3xl text-brand-hyperlink font-bold">
                    {item.value}
                  </p>
                  <p className="text-xs text-brand-hyperlink">{item.yearly}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* billable Action */}
      <div className="grid grid-cols-1 md:grid-cols-2 mt-3 gap-2 ">
        {/* left */}
        <div className="bg-white p-6 rounded-2xl">
          <div>
            <h1 className="font-bold text-2xl text-brand-text-dark">
              Billable Action Feed
            </h1>
            <p className="font-medium text-brand-text-muted mb-4">
              Based on Status
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {getBillableData?.data?.map((item, index) => (
              <div
                key={index}
                className="bg-brand-hyperlink-bg/55 rounded flex items-center justify-between p-3"
              >
                <div className="flex gap-5 items-center">
                  <p className="text-brand-hyperlink border-2 font-bold border-brand-hyperlink flex items-center justify-center h-10 w-10 rounded-full">
                    $
                  </p>

                  <div>
                    <h1 className="font-semibold text-brand-text-dark mb-1">
                      Total Revenue
                    </h1>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-bold text-xl text-brand-success mb-1">
                    +${item.revenue}
                  </p>
                  <p className="font-medium text-brand-text-muted text-sm">
                    {dayjs(item.created_at).format("DD/MM/YYYY hh:mm A")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* right */}
        <div className="bg-white p-6 rounded-2xl">
          {/* text */}
          <div className="flex flex-col items-start mb-6">
            <h1 className="font-semibold text-2xl text-brand-text-dark mb-1">
              ROI Tracker
            </h1>
            <p className="font-medium text-brand-text-muted">
              We are glad to have you onboard. Here is your quick start guide to
              setup the system
            </p>
          </div>
          <ROITracker {...roiData} isHeader={false} />
        </div>
      </div>
    </div>
  );
};

export default CommandCenter;
