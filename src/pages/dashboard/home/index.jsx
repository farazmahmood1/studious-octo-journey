import LoopTracker from "@/components/common/LoopTracker";
import ROITracker from "@/components/common/ROITracker";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  useLazyGetLoopStageStatisticsQuery,
  useGetDashboardLoopInfoQuery,
} from "@/redux/apis/agentDashboardApi";
import {
  Download,
  FileText,
  Shield,
  Target,
  TrendingUp,
  Calendar,
} from "lucide-react";
import React from "react";
import { CSVLink } from "react-csv";
import { AtRiskTimeline, StatisticChart } from "./comps";
import { useSelector } from "react-redux";
import { getLocalDateString } from "@/lib/utils";

const DashboardHome = () => {
  const todayLocal = getLocalDateString();

  const [startDate, setStartDate] = React.useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return getLocalDateString(d);
  });

  const [endDate, setEndDate] = React.useState(todayLocal);

  // Loop Stage Statistics API
  const [getLoopStageStatistics, { data: loopStats }] =
    useLazyGetLoopStageStatisticsQuery();

  // Fetch loop stage statistics when date filters change
  React.useEffect(() => {
    if (startDate && endDate) {
      getLoopStageStatistics({
        startDate: startDate,
        endDate: endDate,
      });
    }
  }, [getLoopStageStatistics, startDate, endDate]);

  // Auto-refresh loop stage statistics every 60 seconds
  React.useEffect(() => {
    if (!startDate || !endDate) return;
    const interval = setInterval(() => {
      getLoopStageStatistics({ startDate, endDate });
    }, 60000);
    return () => clearInterval(interval);
  }, [getLoopStageStatistics, startDate, endDate]);

  const { data: loopInfoData } = useGetDashboardLoopInfoQuery(undefined, {
    pollingInterval: 60000, // Refresh every 1 minute
  });

  const topStatsCards = [
    {
      title: "CPT Revenue Generated",
      value: `$${loopStats?.statistics?.revenue_earned || 0}`,
      icon: TrendingUp,
      cardBg: "#EDDAFFF0",
      iconBg: "#883DCF",
      textColor: "#883DCF",
    },
    {
      title: "Loops Closed",
      value: loopStats?.statistics?.closed_coded || 0,
      icon: Target,
      cardBg: "#D6DCFF",
      iconBg: "#3250FF",
      textColor: "#3250FF",
    },
    {
      title: "AI Risk Loops Saved",
      value: `${loopStats?.statistics?.risk_loops_saved || 0}%`,
      icon: Shield,
      cardBg: "#BEE8FF",
      iconBg: "#2BB2FE",
      textColor: "#2BB2FE",
    },
    {
      title: "Compliance Secured",
      value: `${loopStats?.statistics?.compliance_secured || 0} Days`,
      icon: FileText,
      cardBg: "#C9FFE9",
      iconBg: "#027A48",
      textColor: "#027A48",
    },
  ];

  const trackerData = loopInfoData
    ? [
        {
          label: "Diagnosis & Discharge",
          value:
            loopInfoData?.diagnosis_discharge?.dynamic
              ?.new_patients_discharged_today ?? 0,
          color: "#36A2EB",
          popoverContent: {
            title: "Diagnosis & Discharge",
            items: [
              {
                label: `${
                  loopInfoData?.diagnosis_discharge?.dynamic
                    ?.new_patients_discharged_today ?? 0
                } new patients discharged today.`,
              },
              {
                label: `Clock started: ${loopInfoData?.diagnosis_discharge?.static?.clock_started}`,
              },
              {
                label: loopInfoData?.diagnosis_discharge?.static?.ai_prediction,
              },
            ],
          },
        },
        {
          label: "Routed",
          value:
            loopInfoData?.routed?.dynamic
              ?.patients_assigned_to_specialty_teams ?? 0,
          color: "#6f42c1",
          popoverContent: {
            title: "Routed",
            items: [
              {
                label: `${
                  loopInfoData?.routed?.dynamic
                    ?.patients_assigned_to_specialty_teams ?? 0
                } patients assigned to specialty teams.`,
              },
              {
                label: `Avg SLA left: ${loopInfoData?.routed?.static?.avg_sla_left}`,
              },
              { label: loopInfoData?.routed?.static?.ai_prediction },
            ],
          },
        },
        {
          label: "Outreach",
          value:
            loopInfoData?.outreach?.dynamic?.patients_in_active_outreach ?? 0,
          color: "#4BC0C0",
          popoverContent: {
            title: "Outreach",
            items: [
              {
                label: `${
                  loopInfoData?.outreach?.dynamic
                    ?.patients_in_active_outreach ?? 0
                } patients in active outreach.`,
              },
              { label: loopInfoData?.outreach?.static?.avg_time_left },
              { label: loopInfoData?.outreach?.static?.response_rate },
            ],
          },
        },
        {
          label: "Follow Up",
          value:
            loopInfoData?.follow_up?.dynamic?.patients_awaiting_follow_up ?? 0,
          color: "#FFB26B",
          popoverContent: {
            title: "Follow-Up",
            items: [
              {
                label: `${
                  loopInfoData?.follow_up?.dynamic
                    ?.patients_awaiting_follow_up ?? 0
                } patients awaiting follow-up.`,
              },
              { label: loopInfoData?.follow_up?.static?.avg_contacts_needed },
              { label: loopInfoData?.follow_up?.static?.ai_insight },
            ],
          },
        },
        {
          label: "Escalation",
          value: loopInfoData?.escalation?.dynamic?.patients_escalated ?? 0,
          color: "#FF6384",
          popoverContent: {
            title: "Escalation",
            items: [
              {
                label: `${
                  loopInfoData?.escalation?.dynamic?.patients_escalated ?? 0
                } patients escalated 🚨.`,
              },
              { label: loopInfoData?.escalation?.static?.revenue_at_risk },
              { label: loopInfoData?.escalation?.static?.benchmark },
            ],
          },
        },
        {
          label: "Closed & Coded",
          value:
            loopInfoData?.closed_coded?.dynamic?.loops_closed_this_week ?? 0,
          color: "#49D9E3",
          popoverContent: {
            title: "Closed & Coded",
            items: [
              {
                label: `${
                  loopInfoData?.closed_coded?.dynamic?.loops_closed_this_week ??
                  0
                } loops closed. Avg closure: ${
                  loopInfoData?.closed_coded?.dynamic?.avg_closure_days ?? "-"
                } days.`,
              },
              {
                label: `$${
                  loopInfoData?.closed_coded?.dynamic?.revenue_secured_this_week?.toLocaleString() ??
                  0
                } revenue secured this week.`,
              },
              { label: loopInfoData?.closed_coded?.static?.compliance_log },
            ],
          },
        },
      ]
    : [];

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

  // Prepare combined CSV data
  const combinedCSVHeaders = [
    { label: "Section", key: "section" },
    { label: "Title/Label", key: "name" },
    { label: "Value", key: "value" },
  ];
  const topStatsRows = topStatsCards.map((card) => ({
    section: "Top Card",
    name: card.title,
    value: card.value,
  }));
  const separatorRow = {
    section: "----------",
    name: "----------",
    value: "----------",
  };
  const trackerRows = trackerData.map((item) => ({
    section: "Tracker",
    name: item.label,
    value: item.value,
  }));
  const combinedCSVData = [...topStatsRows, separatorRow, ...trackerRows];
  const { userData } = useSelector((state) => state.auth);

  // Format date for display
  const formatDateDisplay = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen">
      {/* Welcome Section */}
      <div className="flex sm:items-end sm:justify-between mb-6 max-sm:flex-col gap-3 ml-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Welcome Back{" "}
            {userData?.name
              ? userData.name.charAt(0).toUpperCase() + userData.name.slice(1)
              : ""}
            ,
          </h1>
          <p className="text-gray-600">
            Start with a Low-Risk pilot, End with Measurable ROI
          </p>
        </div>
        {/* Filter and Export Section */}
        <div className=" flex flex-col md:flex-row gap-3">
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

          <CSVLink
            data={combinedCSVData}
            headers={combinedCSVHeaders}
            filename="dashboard_export.csv"
          >
            <Button
              variant="outline"
              className="flex items-center gap-2 border-input"
            >
              <Download className="h-4 w-4" />
              Export
            </Button>
          </CSVLink>
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {topStatsCards?.map((card, index) => {
          const IconComponent = card.icon;
          return (
            <Card
              key={index}
              className="border-none shadow-sm"
              style={{ backgroundColor: card.cardBg }}
            >
              <CardContent className="py-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: card.iconBg }}
                  >
                    <IconComponent className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div
                  className="text-sm font-medium opacity-75"
                  style={{ color: card.textColor }}
                >
                  {card.title}
                </div>
                <div
                  className="text-2xl font-bold"
                  style={{ color: card.textColor }}
                >
                  {card.value}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <LoopTracker data={trackerData} showTotal={false} />

      {/* Bottom Section Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-3 gap-2">
        {/* At Risk Timeline Table - Left Side */}
        <div className="lg:col-span-2">
          <AtRiskTimeline />
        </div>

        {/* Right Sidebar */}
        <div className="space-y-2">
          <StatisticChart />
          <ROITracker {...roiData} />
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
