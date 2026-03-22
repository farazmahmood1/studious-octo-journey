import { useGetKpiSummaryQuery } from "@/redux/apis/agentDashboardApi";
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Clock,
} from "lucide-react";

const iconMap = {
  "Total Patients": Users,
  "Total Revenue": DollarSign,
  "Closure Rate": CheckCircle2,
  "At-Risk Patients": AlertTriangle,
  Escalations: ShieldAlert,
  "SLA Breaches": Clock,
};

const colorMap = {
  "Total Patients": "bg-blue-50 text-blue-600",
  "Total Revenue": "bg-green-50 text-green-600",
  "Closure Rate": "bg-emerald-50 text-emerald-600",
  "At-Risk Patients": "bg-amber-50 text-amber-600",
  Escalations: "bg-red-50 text-red-600",
  "SLA Breaches": "bg-orange-50 text-orange-600",
};

function formatValue(value, format) {
  if (format === "currency") {
    return `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  }
  if (format === "percentage") {
    return `${value}%`;
  }
  return Number(value).toLocaleString("en-US");
}

export default function KpiCards() {
  const { data, isLoading } = useGetKpiSummaryQuery();

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl p-4 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-2/3 mb-3" />
            <div className="h-7 bg-gray-200 rounded w-1/2 mb-2" />
            <div className="h-3 bg-gray-200 rounded w-3/4" />
          </div>
        ))}
      </div>
    );
  }

  if (!data?.cards) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      {data.cards.map((card) => {
        const Icon = iconMap[card.title] || Users;
        const colors = colorMap[card.title] || "bg-gray-50 text-gray-600";
        const trend = card.trend;
        const isPositive = card.trend_inverted ? trend <= 0 : trend > 0;
        const hasTrend = trend !== undefined && trend !== null;

        return (
          <div
            key={card.title}
            className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-brand-text-muted truncate">
                {card.title}
              </span>
              <div className={`p-1.5 rounded-lg ${colors}`}>
                <Icon className="w-3.5 h-3.5" />
              </div>
            </div>
            <p className="text-xl font-bold text-brand-text-dark mb-1">
              {formatValue(card.value, card.format)}
            </p>
            <div className="flex items-center gap-1 text-xs">
              {hasTrend ? (
                <>
                  {isPositive ? (
                    <TrendingUp className="w-3 h-3 text-green-500" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-red-500" />
                  )}
                  <span className={isPositive ? "text-green-600" : "text-red-600"}>
                    {trend > 0 ? "+" : ""}
                    {trend}%
                  </span>
                </>
              ) : null}
              <span className="text-brand-text-muted">{card.trend_label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
