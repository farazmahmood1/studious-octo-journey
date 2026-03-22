import Pagination from "@/components/common/Pagination";
import { cn } from "@/lib/utils";
import { useGetAutoProofLogsQuery } from "@/redux/apis/adminApi";
import { useGetTransactionsQuery } from "@/redux/apis/transactionsApi";
import dayjs from "dayjs";
import jsPDF from "jspdf";
import "jspdf-autotable";
import autoTable from "jspdf-autotable";
import { useState } from "react";
import { CSVLink } from "react-csv";

const LogSetting = () => {
  const [logView, setLogView] = useState("AutoProof Logs");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const { data: transactionsResponse } = useGetTransactionsQuery({});
  const BillProofLogsData = transactionsResponse?.data || [];

  const startOfMonth = dayjs().startOf("month").format("YYYY-MM-DD");
  const today = dayjs().format("YYYY-MM-DD");

  const { data: monthlyRevenueResponse } = useGetTransactionsQuery({
    start_date: startOfMonth,
    end_date: today,
  });

  const { data: autoProofLogs } = useGetAutoProofLogsQuery();
  const AutoProoflogsData = autoProofLogs?.data || [];

  const getCurrentData = () => {
    const data =
      logView === "AutoProof Logs" ? AutoProoflogsData : BillProofLogsData;
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  };

  const getTotalPages = () => {
    const data =
      logView === "AutoProof Logs" ? AutoProoflogsData : BillProofLogsData;
    return Math.ceil(data.length / itemsPerPage);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleLogViewChange = (view) => {
    setLogView(view);
    setCurrentPage(1);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();

    if (logView === "AutoProof Logs") {
      doc.text("AutoProof Logs", 14, 10);

      const tableColumn = [
        "Date",
        "Patient Name",
        "Patient ID",
        "Action",
        "Role",
        "TimeStamp",
        "Status",
      ];

      const tableRows = AutoProoflogsData.map((item) => [
        dayjs(item.date).format("DD/MM/YYYY"),
        item.patient_id,
        item.patient_name,
        item.action_taken,
        item.user_role
          ? item.user_role.charAt(0).toUpperCase() + item.user_role.slice(1)
          : "",
        dayjs(item.date).format("HH:mm"),
        // item.status,
        "Audit Ready",
      ]);

      autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 20,
        styles: { fontSize: 9 },
        headStyles: { fillColor: [4, 153, 203] },
      });

      doc.save("auto_proof_logs.pdf");
    } else {
      doc.text("BillProof Logs", 14, 10);

      const tableColumn = [
        "Date",
        "Patient Name",
        "Patient ID",
        "CPT Code",
        "Revenue",
        "Status",
      ];
      const tableRows = BillProofLogsData.map((item) => [
        new Date(item.created_at).toLocaleDateString(),
        item.patient_name,
        item.patient_id,
        item.cpt_code,
        `$${item.revenue}`,
        item.status,
      ]);

      autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 20,
        styles: { fontSize: 9 },
        headStyles: { fillColor: [4, 153, 203] },
      });

      doc.save("bill_proof_logs.pdf");
    }
  };

  const autoProofCSVHeaders = [
    { label: "Date", key: "date" },
    { label: "Patient Name", key: "patient_name" },
    { label: "Patient ID", key: "patient_id" },
    { label: "Action Taken", key: "action_taken" },
    { label: "User Role", key: "user_role" },
    { label: "Timestamp", key: "timestamp" },
    { label: "Status", key: "status" },
  ];

  const getAutoProofCSVData = () => {
    return AutoProoflogsData.map((item) => ({
      date: dayjs(item.date).format("DD/MM/YYYY"),
      patient_name: item.patient_name,
      patient_id: item.patient_id,
      action_taken: item.action_taken,
      user_role: item.user_role,
      timestamp: dayjs(item.date).format("HH:mm"),
      // status: item.status,
      status: "Audit Ready",
    }));
  };

  const billProofCSVHeaders = [
    { label: "Date", key: "created_at" },
    { label: "Patient Name", key: "patient_name" },
    { label: "Patient ID", key: "patient_id" },
    { label: "CPT Code", key: "cpt_code" },
    { label: "Revenue", key: "revenue" },
    { label: "Status", key: "status" },
  ];

  const getBillProofCSVData = () => {
    return BillProofLogsData.map((item) => ({
      ...item,
      created_at: new Date(item.created_at).toLocaleDateString(),
    }));
  };

  const getActionColors = (action) => {
    switch (action.toLowerCase()) {
      case "discharge":
        return "bg-gray-100 text-gray-600";
      case "routed":
        return "bg-blue-100 text-blue-600";
      case "outreach":
        return "bg-yellow-100 text-yellow-600";
      case "follow-up":
        return "bg-purple-100 text-purple-600";
      case "escalation":
        return "bg-orange-100 text-orange-600";
      case "close":
        return "bg-green-100 text-green-600";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl text-brand-text-dark font-semibold">
          {logView}
        </h1>
        <p className="text-brand-hyperlink font-medium">All Logs</p>
      </div>

      <div className="flex flex-col sm:flex-col md:flex-row justify-between max-md:items-start items-center gap-4">
        {/* Toggle Buttons */}
        <div className="flex border border-gray-400 bg-white p-1 gap-2 w-72 rounded-md max-md:justify-start">
          <button
            onClick={() => handleLogViewChange("AutoProof Logs")}
            className={cn(
              "flex-1 flex items-center justify-center h-10 rounded-md px-2 font-semibold transition-colors",
              logView === "AutoProof Logs"
                ? "bg-brand-hyperlink-bg text-brand-hyperlink"
                : "text-brand-text-muted"
            )}
          >
            AutoProof Logs
          </button>
          <button
            onClick={() => handleLogViewChange("BillProof Logs")}
            className={cn(
              "flex-1 flex items-center justify-center h-10 rounded-md px-2 font-semibold transition-colors",
              logView === "BillProof Logs"
                ? "bg-brand-hyperlink-bg text-brand-hyperlink"
                : "text-brand-text-dark/90"
            )}
          >
            BillProof
          </button>
        </div>

        <div className="flex  gap-4 md:justify-start sm:justify-center ">
          <button className="w-40 font-medium cursor-pointer text-brand-text-muted bg-[#F9F9FC] py-2 px-4 border border-color-border rounded-md">
            {logView === "AutoProof Logs" ? (
              <CSVLink
                data={getAutoProofCSVData()}
                headers={autoProofCSVHeaders}
                filename="auto_proof_logs.csv"
              >
                Export CSV
              </CSVLink>
            ) : (
              <CSVLink
                data={getBillProofCSVData()}
                headers={billProofCSVHeaders}
                filename="bill_proof_logs.csv"
              >
                Export CSV
              </CSVLink>
            )}
          </button>
          <button
            onClick={handleExportPDF}
            className="w-40 font-medium cursor-pointer text-brand-text-muted bg-[#F9F9FC] py-2 px-4 border border-color-border rounded-md"
          >
            Export to PDF
          </button>
        </div>
      </div>

      {logView === "AutoProof Logs" && (
        <>
          <div className="overflow-x-auto w-full mt-5">
            <div className="min-w-[800px]">
              <div className="flex justify-between bg-brand-hyperlink py-4 rounded-t-2xl font-medium text-white text-center px-4">
                <div className="w-32">Date</div>
                <div className="w-32">Patient Name</div>
                <div className="w-32">Patient ID</div>
                <div className="w-40">Action Taken</div>
                <div className="w-32">User Role</div>
                <div className="w-24">Time</div>
                <div className="w-32">Status</div>
              </div>

              {getCurrentData().length > 0 ? (
                getCurrentData().map((data, index) => (
                  <div
                    key={index}
                    className="flex justify-between bg-white py-3 rounded-xl my-4 text-center px-4 text-sm"
                  >
                    <div className="w-32">
                      {dayjs(data.date).format("DD/MM/YYYY")}
                    </div>
                    <div className="w-32">{data.patient_name}</div>
                    <div className="w-32">{data.patient_id}</div>
                    <div
                      className={`w-40 p-1 rounded-lg ${getActionColors(
                        data.action_taken
                      )}`}
                    >
                      {data.action_taken}
                    </div>
                    <div className="w-32 capitalize">{data.user_role}</div>
                    <div className="w-24">
                      {dayjs(data.date).format("hh:mm A")}
                    </div>
                    <div className="w-32 bg-green-100 text-green-600 p-1 rounded-lg">
                      Audit Ready
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No Bill Proof Logs found.
                </div>
              )}
            </div>
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={getTotalPages()}
            onPageChange={handlePageChange}
            itemsPerPage={itemsPerPage}
            totalItems={AutoProoflogsData.length}
          />
        </>
      )}

      {logView === "BillProof Logs" && (
        <div className="grid md:grid-cols-3 sm:grid-cols-1 gap-4">
          <div className="md:col-span-2 w-full ">
            <div className="overflow-x-auto">
              <div className="min-w-[550px]">
                <div className="flex justify-between bg-brand-hyperlink py-4 rounded-t-2xl font-medium text-white text-center px-4">
                  <div className="w-full">Date</div>
                  <div className="w-full">Patient Name</div>
                  <div className="w-full">Patient ID</div>
                  <div className="w-full">CPT Code</div>
                  <div className="w-full">Reimbursement</div>
                  <div className="w-full">Status</div>
                </div>

                {getCurrentData().length > 0 ? (
                  getCurrentData().map((log, index) => (
                    <div
                      key={index}
                      className="flex justify-between bg-white py-3 rounded-xl my-4 text-center px-4 text-sm"
                    >
                      <h1 className="w-full">
                        {new Date(log.created_at).toLocaleDateString()}
                      </h1>
                      <h1 className="w-full">{log.patient_name}</h1>
                      <h1 className="w-full">{log.patient_id}</h1>
                      <h1 className="w-full">{log.cpt_code}</h1>
                      <h1 className="w-full">${log.revenue}</h1>
                      <h1
                        className={`p-1 font-semibold rounded-lg w-full text-center
                ${
                  log.status === "submitted"
                    ? "bg-orange-100 text-orange-500"
                    : ""
                }
                ${log.status === "earned" ? "bg-green-100 text-green-600" : ""}
              `}
                      >
                        {log.status}
                      </h1>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No Bill Proof Logs found.
                  </div>
                )}
              </div>
            </div>
            <Pagination
              currentPage={currentPage}
              totalPages={getTotalPages()}
              onPageChange={handlePageChange}
              itemsPerPage={itemsPerPage}
              totalItems={BillProofLogsData.length}
            />
          </div>
          <div className="w-full space-y-4">
            <div className="bg-white space-y-3 px-6 py-6 rounded-md">
              <h1 className="text-xl text-brand-text-dark font-bold">
                Payout Tracker
              </h1>
              <div className="flex gap-2 items-end">
                <h1 className="text-3xl text-brand-hyperlink font-bold">
                  ${monthlyRevenueResponse?.total_revenue || 0}
                </h1>
              </div>
              <div className="py-2 px-3 flex justify-between bg-brand-hyperlink-bg border border-brand-hyperlink rounded-md">
                <h1 className="text-brand-text-dark font-semibold">CCM</h1>
                <h1 className="text-brand-hyperlink font-bold text-lg">
                  $10,309
                </h1>
              </div>
              <div className="py-2 px-3 flex justify-between bg-brand-hyperlink-bg border border-brand-hyperlink rounded-md">
                <h1 className="text-brand-text-dark font-semibold">TMC</h1>
                <h1 className="text-brand-hyperlink font-bold text-lg">
                  $10,309
                </h1>
              </div>
              <div className="py-2 px-3 flex justify-between bg-brand-hyperlink-bg border border-brand-hyperlink rounded-md">
                <h1 className="text-brand-text-dark font-semibold">Other</h1>
                <h1 className="text-brand-hyperlink font-bold text-lg">
                  $12,309
                </h1>
              </div>
            </div>

            <div className="relative overflow-hidden bg-brand-hyperlink text-white p-6 sm:p-10 rounded-md">
              <div className="absolute bottom-[-18px] right-[-25px] w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-white/30 backdrop-blur-lg border border-white/20 shadow-inner z-0"></div>
              <div className="absolute bottom-[-30px] right-5 sm:right-10 w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-white/25 backdrop-blur-md border border-white/20 shadow-inner z-0"></div>
              <div className="relative z-10 text-center sm:text-left">
                <h2 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2">
                  BillProof Alerts
                </h2>
                <p className="text-sm mb-4 sm:mb-5">
                  3 missed billable events last week
                </p>
                <div className="flex justify-center mt-5">
                  <button className="inline-block bg-white text-brand-hyperlink font-semibold px-4 py-2 rounded-lg text-center">
                    Review + Capture Revenue
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogSetting;
