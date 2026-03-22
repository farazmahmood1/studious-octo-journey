import { useState, useEffect } from "react";
import { SlidersHorizontal, Plus, Save, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

const BASE_URL = import.meta.env.VITE_SERVER_BASE_URL || "";

export default function SlaConfigPage() {
  const [matrices, setMatrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // id of row being edited
  const [editData, setEditData] = useState({});
  const [showAdd, setShowAdd] = useState(false);
  const [newRow, setNewRow] = useState({
    specialty: "", discharge_to_routed: 24, routed_to_outreach: 12,
    followup: 48, escalation: 24, close: 72,
  });

  const fetchData = () => {
    fetch(`${BASE_URL}/sla-matrix?page=1&size=100`, { credentials: "include" })
      .then((r) => r.json())
      .then((d) => { setMatrices(d.data || []); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const startEdit = (row) => {
    setEditing(row.id);
    setEditData({ ...row });
  };

  const saveEdit = async () => {
    const res = await fetch(`${BASE_URL}/sla-matrix/${editing}`, {
      method: "PUT", credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editData),
    });
    if (res.ok) {
      toast.success("SLA matrix updated");
      setEditing(null);
      fetchData();
    } else {
      toast.error("Failed to update");
    }
  };

  const deleteRow = async (id) => {
    if (!confirm("Delete this SLA entry?")) return;
    const res = await fetch(`${BASE_URL}/sla-matrix/${id}`, {
      method: "DELETE", credentials: "include",
    });
    if (res.ok) {
      toast.success("Deleted");
      fetchData();
    }
  };

  const addRow = async () => {
    if (!newRow.specialty) return;
    const res = await fetch(`${BASE_URL}/sla-matrix`, {
      method: "POST", credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRow),
    });
    if (res.ok) {
      toast.success("SLA entry added");
      setShowAdd(false);
      setNewRow({ specialty: "", discharge_to_routed: 24, routed_to_outreach: 12, followup: 48, escalation: 24, close: 72 });
      fetchData();
    } else {
      toast.error("Failed to add");
    }
  };

  const columns = [
    { key: "specialty", label: "Specialty", type: "text" },
    { key: "discharge_to_routed", label: "Discharge\u2192Routed (h)", type: "number" },
    { key: "routed_to_outreach", label: "Routed\u2192Outreach (h)", type: "number" },
    { key: "followup", label: "Follow-Up (h)", type: "number" },
    { key: "escalation", label: "Escalation (h)", type: "number" },
    { key: "close", label: "Close (h)", type: "number" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <SlidersHorizontal className="w-6 h-6 text-blue-600" />
            SLA Matrix Configuration
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage SLA deadlines per specialty</p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Add Specialty
        </button>
      </div>

      {/* Add Row */}
      {showAdd && (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-700 mb-3">Add New Specialty</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {columns.map((col) => (
              <div key={col.key}>
                <label className="block text-xs font-medium text-gray-600 mb-1">{col.label}</label>
                <input type={col.type} value={newRow[col.key]}
                  onChange={(e) => setNewRow((p) => ({ ...p, [col.key]: col.type === "number" ? parseFloat(e.target.value) || 0 : e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={addRow} disabled={!newRow.specialty}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50">Add</button>
            <button onClick={() => setShowAdd(false)}
              className="px-4 py-2 text-gray-600 text-sm border rounded-lg hover:bg-gray-50">Cancel</button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {columns.map((col) => (
                  <th key={col.key} className="px-4 py-3 text-left font-medium text-gray-600">{col.label}</th>
                ))}
                <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">Loading...</td></tr>
              ) : matrices.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">No SLA entries</td></tr>
              ) : matrices.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      {editing === row.id ? (
                        <input type={col.type} value={editData[col.key] || ""}
                          onChange={(e) => setEditData((p) => ({ ...p, [col.key]: col.type === "number" ? parseFloat(e.target.value) || 0 : e.target.value }))}
                          className="w-full border border-gray-200 rounded px-2 py-1 text-sm" />
                      ) : (
                        <span className="text-gray-800">{row[col.key] ?? "-"}</span>
                      )}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right">
                    {editing === row.id ? (
                      <div className="flex gap-2 justify-end">
                        <button onClick={saveEdit} className="text-blue-600 hover:text-blue-800"><Save className="w-4 h-4" /></button>
                        <button onClick={() => setEditing(null)} className="text-gray-400 hover:text-gray-600 text-xs">Cancel</button>
                      </div>
                    ) : (
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => startEdit(row)} className="text-gray-400 hover:text-blue-600 text-xs">Edit</button>
                        <button onClick={() => deleteRow(row.id)} className="text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
