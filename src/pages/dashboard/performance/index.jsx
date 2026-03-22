import { useState } from "react";
import { useGetAgentLeaderboardQuery, useGetDepartmentAnalyticsQuery } from "@/redux/apis/agentPerformanceApi";
import { BarChart3, Users, Building2, Trophy, TrendingUp, DollarSign, Activity } from "lucide-react";

function defaultRange() {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 30);
  return {
    start: start.toISOString().split("T")[0],
    end: end.toISOString().split("T")[0],
  };
}

export default function PerformancePage() {
  const [tab, setTab] = useState("agents");
  const range = defaultRange();
  const [startDate, setStartDate] = useState(range.start);
  const [endDate, setEndDate] = useState(range.end);
  const [sortBy, setSortBy] = useState("patients_handled");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-blue-600" />
          Performance Dashboard
        </h1>
        <p className="text-sm text-gray-500 mt-1">Agent metrics and department analytics</p>
      </div>

      {/* Tabs + Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-wrap items-end gap-4">
        <div className="flex bg-gray-100 rounded-lg p-1 mr-4">
          <button
            onClick={() => setTab("agents")}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
              tab === "agents" ? "bg-white text-blue-600 shadow-sm" : "text-gray-500"
            }`}
          >
            <Users className="w-4 h-4 inline mr-1" /> Agents
          </button>
          <button
            onClick={() => setTab("departments")}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
              tab === "departments" ? "bg-white text-blue-600 shadow-sm" : "text-gray-500"
            }`}
          >
            <Building2 className="w-4 h-4 inline mr-1" /> Departments
          </button>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Start</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">End</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        {tab === "agents" && (
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Sort By</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="patients_handled">Patients Handled</option>
              <option value="loops_closed">Loops Closed</option>
              <option value="revenue_recovered">Revenue</option>
              <option value="total_touchpoints">Touchpoints</option>
            </select>
          </div>
        )}
      </div>

      {tab === "agents" ? (
        <AgentTab startDate={startDate} endDate={endDate} sortBy={sortBy} />
      ) : (
        <DepartmentTab startDate={startDate} endDate={endDate} />
      )}
    </div>
  );
}

function AgentTab({ startDate, endDate, sortBy }) {
  const { data, isLoading } = useGetAgentLeaderboardQuery({
    start_date: startDate, end_date: endDate, sort_by: sortBy,
  });
  const agents = data?.data || [];

  if (isLoading) return <LoadingState />;

  return (
    <>
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<Users className="w-5 h-5 text-blue-600" />} label="Total Agents" value={agents.length} />
        <StatCard icon={<Trophy className="w-5 h-5 text-amber-600" />} label="Total Loops Closed"
          value={agents.reduce((s, a) => s + a.loops_closed, 0)} />
        <StatCard icon={<Activity className="w-5 h-5 text-green-600" />} label="Total Touchpoints"
          value={agents.reduce((s, a) => s + a.total_touchpoints, 0)} />
        <StatCard icon={<DollarSign className="w-5 h-5 text-purple-600" />} label="Revenue Recovered"
          value={`$${agents.reduce((s, a) => s + a.revenue_recovered, 0).toLocaleString()}`} />
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <h3 className="text-sm font-semibold text-gray-700">Agent Leaderboard</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-600">#</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Agent</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600">Patients</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600">Touchpoints</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600">Loops Closed</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600">Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {agents.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No agent data</td></tr>
              ) : agents.map((agent, i) => (
                <tr key={agent.agent_name} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {i < 3 ? (
                      <span className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs font-bold text-white ${
                        i === 0 ? "bg-amber-400" : i === 1 ? "bg-gray-400" : "bg-amber-700"
                      }`}>{i + 1}</span>
                    ) : (
                      <span className="text-gray-400">{i + 1}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-800">{agent.agent_name}</td>
                  <td className="px-4 py-3 text-right">{agent.patients_handled}</td>
                  <td className="px-4 py-3 text-right">{agent.total_touchpoints}</td>
                  <td className="px-4 py-3 text-right">{agent.loops_closed}</td>
                  <td className="px-4 py-3 text-right font-medium text-green-600">${agent.revenue_recovered.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function DepartmentTab({ startDate, endDate }) {
  const { data, isLoading } = useGetDepartmentAnalyticsQuery({
    start_date: startDate, end_date: endDate,
  });
  const departments = data?.data || [];

  if (isLoading) return <LoadingState />;

  return (
    <>
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<Building2 className="w-5 h-5 text-blue-600" />} label="Departments" value={departments.length} />
        <StatCard icon={<Users className="w-5 h-5 text-green-600" />} label="Total Patients"
          value={departments.reduce((s, d) => s + d.patient_count, 0)} />
        <StatCard icon={<TrendingUp className="w-5 h-5 text-red-600" />} label="Escalations"
          value={departments.reduce((s, d) => s + d.escalation_count, 0)} />
        <StatCard icon={<DollarSign className="w-5 h-5 text-purple-600" />} label="Total Revenue"
          value={`$${departments.reduce((s, d) => s + d.revenue, 0).toLocaleString()}`} />
      </div>

      {/* Department Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {departments.map((dept) => (
          <div key={dept.department} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">{dept.department}</h3>
              <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full">
                {dept.patient_count} patients
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <p className="text-lg font-bold text-gray-900">{dept.avg_risk}%</p>
                <p className="text-xs text-gray-500">Avg Risk</p>
              </div>
              <div>
                <p className="text-lg font-bold text-red-600">{dept.escalation_count}</p>
                <p className="text-xs text-gray-500">Escalations</p>
              </div>
              <div>
                <p className="text-lg font-bold text-green-600">${dept.revenue.toLocaleString()}</p>
                <p className="text-xs text-gray-500">Revenue</p>
              </div>
            </div>
            {/* Stage Distribution Bar */}
            {dept.stage_distribution && Object.keys(dept.stage_distribution).length > 0 && (
              <div className="mt-4">
                <p className="text-xs text-gray-500 mb-2">Stage Distribution</p>
                <div className="flex gap-1">
                  {Object.entries(dept.stage_distribution).map(([stage, count]) => (
                    <div key={stage} className="flex-1 text-center">
                      <div
                        className="bg-blue-100 rounded-sm"
                        style={{ height: `${Math.max(4, Math.min(40, count * 3))}px` }}
                      />
                      <p className="text-[10px] text-gray-400 mt-1 truncate">{stage}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
      <div className="p-2 rounded-lg bg-gray-50">{icon}</div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 text-center text-gray-400">
      Loading...
    </div>
  );
}
