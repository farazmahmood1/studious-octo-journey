import { useState, useEffect } from "react";
import { Brain, AlertTriangle, TrendingUp, Users, Activity } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_SERVER_BASE_URL || "";

export default function AnalyticsPage() {
  const [modelStatus, setModelStatus] = useState(null);
  const [queue, setQueue] = useState([]);
  const [distribution, setDistribution] = useState({});
  const [loading, setLoading] = useState(true);
  const [department, setDepartment] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      fetch(`${BASE_URL}/analytics/model-status`, { credentials: "include" }).then((r) => r.json()),
      fetch(`${BASE_URL}/analytics/prioritized-queue?limit=20${department ? `&department=${department}` : ""}`, { credentials: "include" }).then((r) => r.json()),
      fetch(`${BASE_URL}/analytics/risk-distribution`, { credentials: "include" }).then((r) => r.json()),
    ]).then(([ms, q, rd]) => {
      setModelStatus(ms);
      setQueue(q.data || []);
      setDistribution(rd.data || {});
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [department]);

  const riskColors = {
    "Very Low": "bg-green-100 text-green-700",
    "Low": "bg-blue-100 text-blue-700",
    "Medium": "bg-yellow-100 text-yellow-700",
    "High": "bg-orange-100 text-orange-700",
    "Critical": "bg-red-100 text-red-700",
  };

  const riskLevelLabel = (level) => {
    const labels = { 1: "Very Low", 2: "Low", 3: "Medium", 4: "High", 5: "Critical" };
    return labels[level] || `Level ${level}`;
  };

  if (loading) {
    return <div className="p-12 text-center text-gray-400">Loading analytics...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Brain className="w-6 h-6 text-purple-600" />
          AI Analytics & Risk Scoring
        </h1>
        <p className="text-sm text-gray-500 mt-1">Predictive risk analysis and prioritized outreach queues</p>
      </div>

      {/* Model Status */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${modelStatus?.model_trained ? "bg-green-50" : "bg-amber-50"}`}>
            <Activity className={`w-5 h-5 ${modelStatus?.model_trained ? "text-green-600" : "text-amber-600"}`} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">
              {modelStatus?.model_trained ? "ML Model Active" : "Time-Based Risk Formula"}
            </h3>
            <p className="text-xs text-gray-500">{modelStatus?.message}</p>
          </div>
        </div>
      </div>

      {/* Risk Distribution */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-700 mb-4">Risk Distribution</h3>
        <div className="flex flex-wrap gap-4">
          {Object.entries(distribution).map(([label, count]) => (
            <div key={label} className="flex items-center gap-2">
              <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${riskColors[label] || "bg-gray-100 text-gray-700"}`}>
                {label}
              </span>
              <span className="text-lg font-bold text-gray-800">{count}</span>
              <span className="text-xs text-gray-400">patients</span>
            </div>
          ))}
        </div>
      </div>

      {/* Prioritized Queue */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <h3 className="text-sm font-semibold text-gray-700">Prioritized Outreach Queue</h3>
          </div>
          <input
            type="text"
            placeholder="Filter by department..."
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm w-48"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-600">#</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Patient</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Department</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Stage</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600">Risk %</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Risk Level</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Last Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {queue.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">No patients in queue</td></tr>
              ) : queue.map((p, i) => (
                <tr key={p.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => navigate(`/dashboard/leads/info/${p.id}`)}>
                  <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{p.patient_name || "N/A"}</td>
                  <td className="px-4 py-3 text-gray-600">{p.department || "-"}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs">{p.loop_stage}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className={`font-bold ${p.risk_percentage >= 70 ? "text-red-600" : p.risk_percentage >= 50 ? "text-amber-600" : "text-gray-700"}`}>
                      {p.risk_percentage}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${riskColors[riskLevelLabel(p.risk_level)] || "bg-gray-100"}`}>
                      {riskLevelLabel(p.risk_level)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500">{p.last_contacted_by || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
