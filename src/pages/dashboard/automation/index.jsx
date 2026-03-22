import { useState, useEffect } from "react";
import { Zap, Plus, ToggleLeft, ToggleRight, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

const BASE_URL = import.meta.env.VITE_SERVER_BASE_URL || "";

export default function AutomationPage() {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [newRule, setNewRule] = useState({
    name: "", action_type: "escalate",
    trigger_conditions: { no_contact_hours: 48 },
    department_filter: "", loop_stage_filter: "",
  });

  // Fetch rules on mount
  useEffect(() => {
    fetch(`${BASE_URL}/escalation-rules`, { credentials: "include" })
      .then((r) => r.json())
      .then((d) => { setRules(d.data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const toggleRule = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/escalation-rules/${id}/toggle`, {
        method: "PATCH", credentials: "include",
      });
      if (res.ok) {
        const d = await res.json();
        setRules((prev) => prev.map((r) => r.id === id ? { ...r, is_active: d.is_active } : r));
      } else toast.error("Failed to toggle rule");
    } catch { toast.error("Network error"); }
  };

  const deleteRule = async (id) => {
    if (!confirm("Delete this rule?")) return;
    try {
      const res = await fetch(`${BASE_URL}/escalation-rules/${id}`, {
        method: "DELETE", credentials: "include",
      });
      if (res.ok) { setRules((prev) => prev.filter((r) => r.id !== id)); toast.success("Rule deleted"); }
      else toast.error("Failed to delete rule");
    } catch { toast.error("Network error"); }
  };

  const createRule = async () => {
    try {
      const res = await fetch(`${BASE_URL}/escalation-rules`, {
        method: "POST", credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRule),
      });
      if (res.ok) {
        const d = await res.json();
        setRules((prev) => [{ ...newRule, id: d.id, is_active: true, created_at: new Date().toISOString() }, ...prev]);
        setShowCreate(false);
        setNewRule({ name: "", action_type: "escalate", trigger_conditions: { no_contact_hours: 48 }, department_filter: "", loop_stage_filter: "" });
        toast.success("Rule created");
      } else toast.error("Failed to create rule");
    } catch { toast.error("Network error"); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-500" />
            Workflow Automation
          </h1>
          <p className="text-sm text-gray-500 mt-1">Auto-escalation rules and bulk operations</p>
        </div>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" /> New Rule
        </button>
      </div>

      {/* Create Form */}
      {showCreate && (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 space-y-4">
          <h3 className="font-semibold text-gray-700">Create Escalation Rule</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Rule Name</label>
              <input value={newRule.name} onChange={(e) => setNewRule((p) => ({ ...p, name: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" placeholder="e.g. Auto-escalate after 48h" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Action</label>
              <select value={newRule.action_type} onChange={(e) => setNewRule((p) => ({ ...p, action_type: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm">
                <option value="escalate">Escalate</option>
                <option value="notify">Notify</option>
                <option value="reassign">Reassign</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">No Contact Hours Threshold</label>
              <input type="number" value={newRule.trigger_conditions.no_contact_hours}
                onChange={(e) => setNewRule((p) => ({ ...p, trigger_conditions: { no_contact_hours: parseInt(e.target.value) || 0 } }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Department Filter (optional)</label>
              <input value={newRule.department_filter} onChange={(e) => setNewRule((p) => ({ ...p, department_filter: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" placeholder="All departments" />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={createRule} disabled={!newRule.name}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50">Create</button>
            <button onClick={() => setShowCreate(false)}
              className="px-4 py-2 text-gray-600 text-sm border rounded-lg hover:bg-gray-50">Cancel</button>
          </div>
        </div>
      )}

      {/* Rules List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700">Escalation Rules</h3>
        </div>
        {loading ? (
          <div className="p-8 text-center text-gray-400">Loading...</div>
        ) : rules.length === 0 ? (
          <div className="p-8 text-center text-gray-400">No rules configured yet</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {rules.map((rule) => (
              <div key={rule.id} className="px-5 py-4 flex items-center justify-between hover:bg-gray-50">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-gray-800">{rule.name}</h4>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      rule.action_type === "escalate" ? "bg-red-100 text-red-700" :
                      rule.action_type === "notify" ? "bg-blue-100 text-blue-700" :
                      "bg-purple-100 text-purple-700"
                    }`}>{rule.action_type}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Trigger: No contact for {rule.trigger_conditions?.no_contact_hours || "?"}h
                    {rule.department_filter && ` | Dept: ${rule.department_filter}`}
                    {rule.loop_stage_filter && ` | Stage: ${rule.loop_stage_filter}`}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => toggleRule(rule.id)} className="text-gray-400 hover:text-blue-600">
                    {rule.is_active ? <ToggleRight className="w-6 h-6 text-green-500" /> : <ToggleLeft className="w-6 h-6" />}
                  </button>
                  <button onClick={() => deleteRule(rule.id)} className="text-gray-400 hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
