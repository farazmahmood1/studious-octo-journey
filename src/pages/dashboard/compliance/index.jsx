import { useState, useMemo } from "react";
import { useGetComplianceReportQuery, useGetAuditLogsQuery } from "@/redux/apis/auditApi";
import { Shield, Download, Filter, Clock, User, FileText } from "lucide-react";

const BASE_URL = import.meta.env.VITE_SERVER_BASE_URL || "";

function formatDate(d) {
  return new Date(d).toLocaleString("en-US", {
    month: "short", day: "numeric", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

// Default to last 30 days
function defaultRange() {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 30);
  return {
    start: start.toISOString().split("T")[0],
    end: end.toISOString().split("T")[0],
  };
}

export default function CompliancePage() {
  const range = defaultRange();
  const [startDate, setStartDate] = useState(range.start);
  const [endDate, setEndDate] = useState(range.end);
  const [reportType, setReportType] = useState("all");
  const [logsPage, setLogsPage] = useState(1);
  const [entityFilter, setEntityFilter] = useState("");
  const [actionFilter, setActionFilter] = useState("");

  const { data: report, isLoading: reportLoading } = useGetComplianceReportQuery(
    { startDate, endDate, reportType },
    { skip: !startDate || !endDate }
  );

  const { data: logsData, isLoading: logsLoading } = useGetAuditLogsQuery({
    page: logsPage,
    size: 25,
    ...(entityFilter && { entity_type: entityFilter }),
    ...(actionFilter && { action: actionFilter }),
    ...(startDate && { start_date: startDate }),
    ...(endDate && { end_date: endDate }),
  });

  const summary = report?.summary || {};
  const logs = logsData?.data || [];
  const pagination = logsData?.pagination || {};

  const exportUrl = `${BASE_URL}/audit/compliance-report/export?start_date=${startDate}&end_date=${endDate}&report_type=${reportType}`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Shield className="w-6 h-6 text-blue-600" />
            Compliance & Audit Trail
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Full audit log of all platform actions for regulatory compliance
          </p>
        </div>
        <a
          href={exportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </a>
      </div>

      {/* Filters Row */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">End Date</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Report Type</label>
          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All</option>
            <option value="patient">Patient</option>
            <option value="transaction">Transaction</option>
            <option value="escalation">Escalation</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Entity Type</label>
          <select
            value={entityFilter}
            onChange={(e) => { setEntityFilter(e.target.value); setLogsPage(1); }}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All</option>
            <option value="patient">Patient</option>
            <option value="transaction">Transaction</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Action</label>
          <select
            value={actionFilter}
            onChange={(e) => { setActionFilter(e.target.value); setLogsPage(1); }}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All</option>
            <option value="create">Create</option>
            <option value="update">Update</option>
            <option value="delete">Delete</option>
            <option value="escalate">Escalate</option>
            <option value="auto_stage_change">Auto Stage Change</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      {!reportLoading && summary.total_entries !== undefined && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SummaryCard
            icon={<FileText className="w-5 h-5 text-blue-600" />}
            label="Total Entries"
            value={summary.total_entries}
          />
          <SummaryCard
            icon={<User className="w-5 h-5 text-green-600" />}
            label="Unique Users"
            value={Object.keys(summary.user_breakdown || {}).length}
          />
          <SummaryCard
            icon={<Filter className="w-5 h-5 text-purple-600" />}
            label="Action Types"
            value={Object.keys(summary.action_breakdown || {}).length}
          />
          <SummaryCard
            icon={<Clock className="w-5 h-5 text-amber-600" />}
            label="Entity Types"
            value={Object.keys(summary.entity_breakdown || {}).length}
          />
        </div>
      )}

      {/* Action Breakdown */}
      {!reportLoading && summary.action_breakdown && (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Action Breakdown</h3>
          <div className="flex flex-wrap gap-3">
            {Object.entries(summary.action_breakdown).map(([action, count]) => (
              <span
                key={action}
                className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-xs font-medium text-gray-700"
              >
                {action}: <span className="font-bold text-blue-600">{count}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Audit Log Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700">Audit Log Entries</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Timestamp</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">User</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Entity</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Action</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Changes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {logsLoading ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">Loading...</td></tr>
              ) : logs.length === 0 ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">No audit entries found</td></tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{formatDate(log.created_at)}</td>
                    <td className="px-4 py-3">
                      <span className="font-medium text-gray-800">{log.user_name || "system"}</span>
                      {log.user_role && (
                        <span className="ml-1 text-xs text-gray-400">({log.user_role})</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="capitalize text-gray-700">{log.entity_type}</span>
                      {log.entity_id && (
                        <span className="ml-1 text-xs text-gray-400">#{log.entity_id}</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <ActionBadge action={log.action} />
                    </td>
                    <td className="px-4 py-3 max-w-xs truncate text-gray-500 text-xs">
                      {log.changes || log.notes || "-"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs text-gray-500">
              Page {pagination.page} of {pagination.pages} ({pagination.total} entries)
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setLogsPage((p) => Math.max(1, p - 1))}
                disabled={logsPage <= 1}
                className="px-3 py-1 text-xs border rounded-md hover:bg-gray-50 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                onClick={() => setLogsPage((p) => Math.min(pagination.pages, p + 1))}
                disabled={logsPage >= pagination.pages}
                className="px-3 py-1 text-xs border rounded-md hover:bg-gray-50 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SummaryCard({ icon, label, value }) {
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

function ActionBadge({ action }) {
  const colors = {
    create: "bg-green-100 text-green-700",
    update: "bg-blue-100 text-blue-700",
    update_status: "bg-blue-100 text-blue-700",
    delete: "bg-red-100 text-red-700",
    escalate: "bg-amber-100 text-amber-700",
    auto_stage_change: "bg-purple-100 text-purple-700",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[action] || "bg-gray-100 text-gray-700"}`}>
      {action.replace(/_/g, " ")}
    </span>
  );
}
