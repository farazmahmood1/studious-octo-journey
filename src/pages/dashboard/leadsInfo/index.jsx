import DayAvailability from "@/components/common/DayAvailablity";
import LoopTracker from "@/components/common/LoopTracker";
import Spinner from "@/components/common/Spinner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { formatPhone } from "@/lib/utils";
import {
  useCreatePatientTodoMutation,
  useDeletePatientTodoMutation,
  useGetPatientByIdQuery,
  useGetPatientHistoryQuery,
  useGetPatientTodosQuery,
  useUpdatePatientDescriptionMutation,
  useUpdatePatientMutation,
  useUpdatePatientTodoMutation,
} from "@/redux/apis/patientsApi";
import { editLeadSchema } from "@/validators/leadSchema";
import {
  BadgeCheck,
  ChevronRight,
  Edit,
  Mail,
  Phone,
  Plus,
  Send,
  Trash,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { useParams } from "react-router-dom";
import { useGetPatientAuditTrailQuery } from "@/redux/apis/auditApi";

const trackerData = [
  {
    label: "Closed & Coded",
    value: 297,
    color: "#49D9E3", // Cyan
  },
  {
    label: "Diagnosis & Discharge",
    value: 1288,
    color: "#36A2EB", // Blue
  },
  {
    label: "Routed",
    value: 283,
    color: "#6f42c1", // Purple
  },
  {
    label: "Outreach",
    value: 312,
    color: "#4BC0C0", // Green
  },
  {
    label: "Follow Up",
    value: 297,
    color: "#FFB26B", // Orange
  },
  {
    label: "Escalation",
    value: 198,
    color: "#FF6384", // Red
  },
];

const LeadsInfo = () => {
  const { patientId } = useParams();
  const [newTaskText, setNewTaskText] = useState("");
  const [showAddTaskInput, setShowAddTaskInput] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [descriptionText, setDescriptionText] = useState("");
  const [isDayModal, setIsDayModal] = useState(false);
  const [formData, setFormData] = useState({
    patient_name: "",
    department: "",
    diagnosis: "",
    loop_stage: "",
    revenue_earned: "",
    discharge_date: "",
    email: "",
    contact_number: "",
    previous_history: "",
    risk_level: "",
  });
  const [formErrors, setFormErrors] = useState({});

  const [activeTab, setActiveTab] = useState("activity");
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactModalContent, setContactModalContent] = useState("");

  const openContactModal = (type, value) => {
    setContactModalContent({ type, value });
    setIsContactModalOpen(true);
  };

  const closeContactModal = () => {
    setIsContactModalOpen(false);
    setContactModalContent("");
  };

  // Fetch patient data by ID
  const {
    data: patientData,
    isLoading: patientLoading,
    error: patientError,
    refetch,
  } = useGetPatientByIdQuery(patientId);

  // Fetch patient todos
  const {
    data: todosData,
    isLoading: todosLoading,
    error: todosError,
  } = useGetPatientTodosQuery({ patientId });

  // Mutations for CRUD operations
  const [createTodo] = useCreatePatientTodoMutation();
  const [updateTodo] = useUpdatePatientTodoMutation();
  const [deleteTodo] = useDeletePatientTodoMutation();
  const [updatePatient] = useUpdatePatientMutation();
  const [updatePatientDescription] = useUpdatePatientDescriptionMutation();

  const { data: historyData, isLoading: historyLoading } =
    useGetPatientHistoryQuery({ patientId });

  const handleShareCurrentUrl = async () => {
    try {
      const url = window.location.href; // current browser URL
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const tempInput = document.createElement("input");
        tempInput.value = url;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      toast.success("URL copied to clipboard");
    } catch (err) {
      toast.error("Failed to copy URL");
      console.log(err);
    }
  };

  if (patientLoading || todosLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <Spinner />
      </div>
    );
  }

  if (patientError || todosError) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-center">
          <p className="text-red-500 mb-2">Failed to load patient data</p>
          <p className="text-sm text-gray-500">Please try again later</p>
        </div>
      </div>
    );
  }
  console.log(patientData);

  const patient = patientData?.data || {};
  const patientName = patient.patient_name || "Unknown Patient";

  const riskPercentage = patient.risk_percentage;
  const specialty = patient.department || "Unknown";
  const diagnosis = patient.diagnosis || "Not specified";
  const loopStage = patient.loop_stage || "Unknown";
  const cptRevenue = patient.revenue_earned
    ? `$${patient.revenue_earned}`
    : "$0";
  const dischargeDate = patient.discharge_date || "Not specified";
  const email = patient.email || "Not provided";
  const contactNumber = patient.contact_number || "Not provided";
  const previousHistory = patient.description;
  const createdAt = patient.created_at
    ? new Date(patient.created_at).toLocaleDateString()
    : "Unknown";

  const id = patient.id;

  const dayAvailablity = patient.availability;
  const lastVisited = createdAt;
  const description = previousHistory;

  // Extract todos data with validation
  const todos = Array.isArray(todosData?.data)
    ? todosData.data.filter(
        (todo) =>
          todo &&
          typeof todo === "object" &&
          todo.id &&
          (typeof todo.task === "string" || typeof todo.todo_text === "string")
      )
    : [];

  // Handler functions for todos CRUD
  const handleAddTask = async () => {
    if (!newTaskText.trim()) return;

    try {
      await createTodo({
        patient_id: patientId,
        todo_text: newTaskText.trim(),
        completed: false,
      }).unwrap(); // Use unwrap to get the actual result or throw on error
      setNewTaskText("");
      setShowAddTaskInput(false); // Hide input after successful addition
    } catch (error) {
      console.error("Failed to create todo:", error);
      // Could add toast notification here
    }
  };

  const handleToggleAddTaskInput = () => {
    setShowAddTaskInput(!showAddTaskInput);
    if (showAddTaskInput) {
      // If hiding the input, clear the text
      setNewTaskText("");
    }
  };

  const handleToggleTask = async (todoId, currentStatus) => {
    try {
      await updateTodo({
        todoId,
        chk: !currentStatus,
      }).unwrap();
    } catch (error) {
      console.error("Failed to update todo:", error);
      // Could add toast notification here
    }
  };

  const handleDeleteTask = async (todoId) => {
    try {
      await deleteTodo(todoId).unwrap();
    } catch (error) {
      console.error("Failed to delete todo:", error);
      // Could add toast notification here
    }
  };
  console.log(patient.loop_stage);
  // Form handling functions
  const handleOpenEditModal = () => {
    setFormData({
      patient_name: patient.patient_name || "",
      department: patient.department || "",
      diagnosis: patient.diagnosis || "",
      loop_stage: patient.loop_stage || "",
      revenue_earned: patient.revenue_earned || "",
      discharge_date: patient.discharge_date || "",
      email: patient.email || "",
      contact_number: patient.contact_number || "",
      previous_history: patient.previous_history || "",
      risk_level: patient.risk_level || patient.risk_percentage || "",
    });
    setIsEditModalOpen(true);
  };

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // remove error for this field if any
    setFormErrors((prevErrors) => {
      if (!prevErrors[field]) return prevErrors;
      const updatedErrors = { ...prevErrors };
      delete updatedErrors[field];
      return updatedErrors;
    });
  };

  const handleSavePatient = async () => {
    const validation = editLeadSchema.safeParse(formData);

    if (!validation.success) {
      const errors = {};
      validation.error.issues.forEach((err) => {
        errors[err.path[0]] = err.message;
      });
      setFormErrors(errors);
      return;
    }

    try {
      await updatePatient({
        patientId,
        ...formData,
        revenue_earned: parseFloat(formData.revenue_earned) || 0,
        risk_level: parseInt(formData.risk_level) || 0,
      }).unwrap();

      setIsEditModalOpen(false);
      refetch();
      toast.success("Patient updated!");
    } catch (error) {
      console.error("Failed to update patient:", error);
    }
  };

  // Description editing handlers
  const handleStartEditDescription = () => {
    setDescriptionText(description);
    setIsEditingDescription(true);
  };

  const handleCancelEditDescription = () => {
    setDescriptionText("");
    setIsEditingDescription(false);
  };

  const handleSaveDescription = async () => {
    if (!descriptionText.trim()) return;

    try {
      await updatePatientDescription({
        patientId,
        description: descriptionText.trim(),
      }).unwrap();
      setIsEditingDescription(false);
      setDescriptionText("");
      toast.success("Description updated!");
    } catch (error) {
      toast.error("Something went wrong");
      console.error("Failed to update description:", error);
    }
  };

  const FormError = ({ message }) =>
    message ? <p className="text-red-500 text-sm">{message}</p> : null;

  return (
    <div className="  flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-semibold text-brand-text-dark text-2xl">
            {patientName.length > 30
              ? patientName.slice(0, 30) + "..."
              : patientName}
          </h1>
          <div className="flex items-center gap-1 mt-2">
            <p className="font-medium text-brand-hyperlink text-sm">Leads</p>
            <ChevronRight className="w-4 h-4 text-brand-text-muted" />
            <p className="font-medium text-brand-text-muted text-sm">
              Leads info
            </p>
          </div>
        </div>
        <div className="flex gap-3 mt-4 sm:mt-0">
          <Button
            onClick={handleOpenEditModal}
            variant="outline"
            className="flex items-center gap-2 p-6 w-24"
          >
            <Edit className="w-4 h-4" />
            <span>Edit</span>
          </Button>
          <button
            onClick={handleShareCurrentUrl}
            className="px-5 py-3 text-white cursor-pointer bg-brand-hyperlink rounded-[10px] flex items-center gap-2"
            aria-label="Copy page URL to clipboard"
            title="Copy link"
          >
            <Send className="w-6 h-6" />
            <span className="font-medium">Share</span>
          </button>
        </div>
      </div>

      {/* Lead Card */}
      <div className="bg-white py-4 w-full rounded-2xl flex flex-col gap-4 px-4 sm:px-8">
        <h1 className="font-semibold text-brand-text-dark text-xl ">
          {patientName.length > 30
            ? patientName.slice(0, 30) + "..."
            : patientName}
        </h1>
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div className="flex flex-wrap gap-8">
            <div>
              <p className="font-normal text-brand-text-muted">Risk</p>
              <p
                className={`py-0.5 px-2 rounded-[5px] text-sm mt-1 ${
                  riskPercentage > 50
                    ? "bg-red-100 text-red-600"
                    : "bg-brand-success-bg text-brand-success"
                }`}
              >
                {riskPercentage ? `${riskPercentage}%` : 0}
              </p>
            </div>
            <div>
              <p className="font-medium text-brand-text-muted">Specialty</p>
              <p className="font-medium text-brand-text-dark mt-1">
                {specialty}
              </p>
            </div>
            <div>
              <p className="font-medium text-brand-text-muted">Diagnosis</p>
              <p className="font-medium text-brand-text-dark mt-1 max-w-3xs custom-scrollbar max-h-24 overflow-y-auto overflow-x-hidden whitespace-pre-wrap break-words">
                {diagnosis}
              </p>
            </div>
            <div>
              <p className="font-medium text-brand-text-muted">Loops Stage</p>
              <p className="font-medium text-brand-text-dark mt-1">
                {loopStage}
              </p>
            </div>
            <div>
              <p className="font-medium text-brand-text-muted">CPT Revenue</p>
              <p className="font-medium text-brand-text-dark mt-1">
                {cptRevenue}
              </p>
            </div>
            <div>
              <p className="font-medium text-brand-text-muted">
                Discharge Date
              </p>
              <p className="font-medium text-brand-text-dark mt-1">
                {dischargeDate}
              </p>
            </div>
          </div>
          <div className="flex gap-4 mt-4 lg:mt-0">
            <button
              onClick={() => openContactModal("email", email)}
              className="h-10 w-10 sm:h-8 sm:w-8 flex items-center justify-center bg-brand-hyperlink-bg rounded-[7px] active:scale-95 transition-transform"
            >
              <Mail className="text-brand-hyperlink h-5 w-5" />
            </button>

            <button
              onClick={() => openContactModal("phone", contactNumber)}
              className="h-10 w-10 sm:h-8 sm:w-8 flex items-center justify-center bg-brand-hyperlink-bg rounded-[7px] active:scale-95 transition-transform"
            >
              <Phone className="text-brand-hyperlink h-5 w-5" />
            </button>
          </div>

          {/* Contact Modal */}
          {isContactModalOpen && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
              <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-lg relative">
                <button
                  onClick={closeContactModal}
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <h2 className="text-lg font-semibold mb-4 text-brand-text-dark">
                  Contact Information
                </h2>

                {contactModalContent.type === "email" ? (
                  <div className="flex gap-2">
                    <span>Email:</span>
                    <a
                      href={`mailto:${contactModalContent.value}`}
                      className="text-brand-hyperlink underline break-all"
                    >
                      {contactModalContent.value}
                    </a>
                  </div>
                ) : contactModalContent.type === "phone" ? (
                  <div className="flex gap-2">
                    <span>Phone:</span>
                    <a
                      href={`tel:${contactModalContent.value}`}
                      className="text-brand-hyperlink underline break-all"
                    >
                      {contactModalContent.value}
                    </a>
                  </div>
                ) : (
                  <p className="text-brand-text-muted">
                    {contactModalContent.value}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-4 w-full">
        {/* Left Column */}
        <div className="w-full lg:w-2/3 bg-white px-4 sm:px-6 pb-10 rounded-2xl flex flex-col gap-6 ">
          <h1 className="font-semibold text-brand-text-dark text-xl pt-6">
            {patientName.length > 30
              ? patientName.slice(0, 30) + "..."
              : patientName}
          </h1>
          <div className="flex flex-col sm:flex-row gap-5 items-center">
            <img
              src="/images/leads.jpg"
              alt="Patient"
              className="h-44 w-full sm:w-2/5 object-cover rounded-xl"
            />
            <div className="w-full sm:w-3/5">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-semibold text-brand-text-dark text-lg">
                  Description
                </h2>
                {!isEditingDescription ? (
                  <button
                    onClick={handleStartEditDescription}
                    className="text-brand-hyperlink text-sm font-medium hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveDescription}
                      className="text-green-600 hover:text-green-700 text-sm font-medium"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancelEditDescription}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
              {isEditingDescription ? (
                <>
                  <textarea
                    value={descriptionText}
                    onChange={(e) => setDescriptionText(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md text-brand-text-muted text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-brand-hyperlink resize-none"
                    rows={4}
                    maxLength={500}
                    placeholder="Enter description..."
                  />
                  <div className="text-right text-xs text-gray-500 mt-1">
                    {descriptionText?.length}/500
                  </div>
                </>
              ) : (
                <p className="text-brand-text-muted custom-scrollbar text-sm leading-relaxed h-32 max-w-sm overflow-y-auto overflow-x-hidden break-words whitespace-pre-wrap">
                  {description ? description : "No description Available"}
                </p>
              )}
            </div>
          </div>

          {/* Info Badges */}
          <div className="flex flex-col sm:flex-row justify-between py-6">
            <div className="flex gap-3 items-center md:pl-3">
              <span className="h-10 w-10 bg-gray-200 flex items-center justify-center rounded-full">
                <BadgeCheck className="h-5 w-5 text-brand-text-muted" />
              </span>
              <div className="flex items-center justify-between py-3 w-60">
                <div className="flex flex-col mr-2">
                  <div className="flex gap-4 items-center">
                    <p className="font-medium text-base text-brand-text-muted">
                      Day Availability
                    </p>
                    <Dialog open={isDayModal} onOpenChange={setIsDayModal}>
                      <DialogTrigger asChild>
                        <div className="text-sm text-brand-hyperlink hover:underline cursor-pointer">
                          Edit
                        </div>
                      </DialogTrigger>

                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle className="text-lg font-semibold">
                            Update Day Availability
                          </DialogTitle>
                        </DialogHeader>

                        <DayAvailability
                          id={id}
                          existingDays={dayAvailablity}
                          onClose={() => setIsDayModal(false)}
                        />
                      </DialogContent>
                    </Dialog>
                  </div>
                  <h1 className="font-semibold text-brand-text-dark text-sm mt-0.5">
                    {dayAvailablity?.length > 0 ? (
                      <span>{dayAvailablity}</span>
                    ) : (
                      <span className="text-brand-text-muted italic">
                        No Availablity selected
                      </span>
                    )}
                  </h1>
                </div>
              </div>
            </div>
            <div className="flex gap-3 items-center mr-3">
              <span className="h-10 w-10 bg-gray-200 flex items-center justify-center rounded-full">
                <BadgeCheck className="h-5 w-5 text-brand-text-muted" />
              </span>
              <div>
                <p className="font-medium text-sm text-brand-text-muted">
                  Last Visited
                </p>
                <h1 className="font-medium text-brand-text-dark">
                  {lastVisited}
                </h1>
              </div>
            </div>
          </div>

          <hr className="border border-gray-300" />

          {/* Loop Stage Tracker */}
          <div className="-mb-20">
            <h2 className="font-semibold text-brand-text-dark  text-xl">
              Loop Stage Tracker
            </h2>
            {(() => {
              // Map backend loop stages to the tracker labels
              // We normalize to lowercase for robust matching
              const stage = String(loopStage || "").toLowerCase();
              let highlightLabel = "";
              if (stage.includes("escalation")) highlightLabel = "Escalation";
              else if (stage.includes("closed"))
                highlightLabel = "Closed & Coded";
              else if (stage.includes("coded"))
                highlightLabel = "Closed & Coded";
              else if (
                stage.includes("diagnosis") ||
                stage.includes("discharge")
              )
                highlightLabel = "Diagnosis & Discharge";
              else if (stage.includes("routed")) highlightLabel = "Routed";
              else if (stage.includes("outreach")) highlightLabel = "Outreach";
              else if (stage.includes("follow")) highlightLabel = "Follow Up";

              return (
                <LoopTracker
                  data={trackerData}
                  isHeader={false}
                  // Only this LeadsInfo instance passes highlightLabel to glow the current stage
                  highlightLabel={highlightLabel}
                />
              );
            })()}
          </div>
          {/* Activity / Audit / Communications Tabs */}
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-2">
            {["activity", "audit", "communications"].map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-md capitalize transition-colors ${activeTab === tab ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                {tab === "activity" ? "Activity" : tab === "audit" ? "Audit Trail" : "Communications"}
              </button>
            ))}
          </div>

          {activeTab === "activity" && (
          <div className="p-4 sm:p-6 bg-white rounded-lg max-h-96 overflow-y-auto custom-scrollbar">
            {historyLoading ? (
              <div className="flex justify-center items-center py-8">
                <Spinner />
              </div>
            ) : historyData?.data && historyData.data.length > 0 ? (
              <ul className="space-y-0">
                {historyData.data.map((item, idx) => (
                  <li
                    key={item.id || idx}
                    className="relative flex items-start gap-4 pb-8"
                  >
                    {/* Vertical dotted line connecting circles */}
                    {idx !== historyData.data.length - 1 && (
                      <div className="absolute left-3 top-10 w-0.5 h-16 border-l-2 border-dashed border-gray-300"></div>
                    )}

                    <div className="relative z-10 w-[26px] h-[26px] bg-brand-hyperlink border-4 border-purple-100 rounded-full flex-shrink-0 mt-0.5"></div>

                    <div className="ml-4 flex-1 pt-0.5">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-gray-800">
                          {item.loop_stage || "Activity"}
                        </h3>
                        <span className="text-sm text-gray-500">
                          {item.contacted_at
                            ? new Date(item.contacted_at).toLocaleDateString()
                            : item.created_at
                            ? new Date(item.created_at).toLocaleDateString()
                            : "Unknown date"}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-gray-600">
                        {item.contacted_by && (
                          <>
                            <span className="text-blue-600 font-medium">
                              {item.contacted_by}
                            </span>{" "}
                          </>
                        )}
                        {item.diagnosis && `Diagnosed: ${item.diagnosis}`}
                        {item.risk_level !== undefined &&
                          ` | Risk: ${item.risk_level}%`}
                        {!item.diagnosis &&
                          !item.contacted_by &&
                          "Activity recorded"}
                      </p>
                      {item.loop_stage && (
                        <div className="mt-2 flex gap-2 flex-wrap">
                          <span className="px-2 py-1 text-xs font-medium rounded-md bg-blue-100 text-blue-600">
                            {item.loop_stage}
                          </span>
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8">
                <p className="text-brand-text-muted text-sm">
                  No activity history available
                </p>
              </div>
            )}
          </div>
          )}

          {activeTab === "audit" && <AuditTrailTab patientId={patientId} />}
          {activeTab === "communications" && <CommunicationsTab patientId={patientId} />}
        </div>

        {/* Right Column */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6">
          {/* To Do List */}
          <div className="bg-white rounded-[12px] px-4 sm:px-6 py-4">
            <div className="flex justify-between py-3 items-center">
              <h1 className="text-xl font-semibold text-brand-hyperlink">
                To Do List
              </h1>
              <button
                onClick={handleToggleAddTaskInput}
                className="font-bold text-brand-hyperlink flex items-center gap-1 hover:opacity-80"
              >
                <Plus /> <span>{showAddTaskInput ? "Cancel" : "Add Task"}</span>
              </button>
            </div>
            <hr className="border border-gray-300" />
            <div className="py-4">
              <h1 className="font-semibold text-brand-text-dark py-2">
                Task List
              </h1>
              {/* Add new task input */}
              {showAddTaskInput && (
                <div className="mb-4">
                  <input
                    type="text"
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleAddTask()}
                    placeholder="Enter new task..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-hyperlink"
                    autoFocus
                  />
                </div>
              )}
              <div className="flex flex-col gap-3">
                {todos.map((todo) => (
                  <div
                    key={todo.id}
                    className="flex justify-between items-center py-2"
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() =>
                          handleToggleTask(todo.id, todo.completed)
                        }
                        className="w-5 h-5 rounded"
                      />
                      <span
                        className={
                          todo.completed ? "line-through text-gray-500" : ""
                        }
                      >
                        {typeof todo.task === "string"
                          ? todo.task
                          : typeof todo.todo_text === "string"
                          ? todo.todo_text
                          : "Invalid task"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-medium ${
                          todo.chk
                            ? "bg-brand-success-bg text-brand-success"
                            : "bg-orange-100 text-orange-600"
                        }`}
                      >
                        {todo.chk ? "Done" : "Due"}
                      </span>
                      <button
                        onClick={() => handleDeleteTask(todo.id)}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
                {todos.length === 0 && (
                  <p className="text-gray-500 text-sm text-center py-4">
                    No tasks yet. Add a new task above.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Patient Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Patient Information</DialogTitle>
            <DialogDescription>
              Update the patient details below. Changes will be saved
              immediately.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patient_name">Patient Name</Label>
                <Input
                  id="patient_name"
                  value={formData.patient_name}
                  onChange={(e) =>
                    handleFormChange("patient_name", e.target.value)
                  }
                  placeholder="Enter patient name"
                />
                <FormError message={formErrors.patient_name} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department/Specialty</Label>
                <Select
                  value={formData.department}
                  onValueChange={(value) =>
                    handleFormChange("department", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                    <SelectItem value="neurology">Neurology</SelectItem>
                    <SelectItem value="orthopedics">Orthopedics</SelectItem>
                    <SelectItem value="gynecology">Gynecology</SelectItem>
                    <SelectItem value="general Medicine">
                      General Medicine
                    </SelectItem>
                    <SelectItem value="pediatrics">Pediatrics</SelectItem>
                    <SelectItem value="dermatology">Dermatology</SelectItem>
                    <SelectItem value="psychiatry">Psychiatry</SelectItem>
                  </SelectContent>
                </Select>
                <FormError message={formErrors.department} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="diagnosis">Diagnosis</Label>
                <Input
                  id="diagnosis"
                  value={formData.diagnosis}
                  onChange={(e) =>
                    handleFormChange("diagnosis", e.target.value)
                  }
                  placeholder="Enter diagnosis"
                />
                <FormError message={formErrors.diagnosis} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="loop_stage">Loop Stage</Label>
                <Select
                  value={formData.loop_stage}
                  onValueChange={(value) =>
                    handleFormChange("loop_stage", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select loop stage" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Escalation">Escalation</SelectItem>
                    <SelectItem value="Closed & Coded">
                      Closed & Coded
                    </SelectItem>
                    <SelectItem value="Diagnosis & Discharge">
                      Diagnosis & Discharge
                    </SelectItem>
                    <SelectItem value="Routed">Routed</SelectItem>
                    <SelectItem value="Outreach">Outreach</SelectItem>
                    <SelectItem value="Follow-up">Follow Up</SelectItem>
                  </SelectContent>
                </Select>
                <FormError message={formErrors.loop_stage} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="revenue_earned">CPT Revenue ($)</Label>
                <Input
                  id="revenue_earned"
                  type="number"
                  value={formData.revenue_earned}
                  onChange={(e) =>
                    handleFormChange("revenue_earned", e.target.value)
                  }
                  placeholder="0.00"
                />
                <FormError message={formErrors.revenue_earned} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="risk_level">Risk Level</Label>
                <Select
                  value={String(formData.risk_level)}
                  onValueChange={(value) =>
                    handleFormChange("risk_level", parseInt(value))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select risk level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Low</SelectItem>
                    <SelectItem value="2">Medium</SelectItem>
                    <SelectItem value="3">High</SelectItem>
                  </SelectContent>
                </Select>
                <FormError message={formErrors.risk_level} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleFormChange("email", e.target.value)}
                  placeholder="patient@example.com"
                />
                <FormError message={formErrors.email} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact_number">Contact Number</Label>
                <Input
                  id="contact_number"
                  type="tel"
                  value={formData.contact_number}
                  onChange={(e) =>
                    handleFormChange(
                      "contact_number",
                      formatPhone(e.target.value)
                    )
                  }
                />
                <FormError message={formErrors.contact_number} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="discharge_date">Discharge Date</Label>
              <Input
                id="discharge_date"
                type="date"
                value={formData.discharge_date}
                onChange={(e) =>
                  handleFormChange("discharge_date", e.target.value)
                }
              />
              <FormError message={formErrors.discharge_date} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="previous_history">
                Previous History / Description
              </Label>
              <Textarea
                className="max-w-[450px]"
                id="previous_history"
                value={formData.previous_history}
                onChange={(e) =>
                  handleFormChange("previous_history", e.target.value)
                }
                placeholder="Enter patient history and description..."
                rows={4}
              />
              <div className="text-right text-xs text-gray-500 mt-1">
                {formData.previous_history?.length}/500
              </div>
              <FormError message={formErrors.previous_history} />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="auth" className="w-32" onClick={handleSavePatient}>
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: var(--color-border);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: skyblue;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

function AuditTrailTab({ patientId }) {
  const { data, isLoading } = useGetPatientAuditTrailQuery({ patientId, page: 1, size: 50 });
  const entries = data?.data || [];

  const actionColors = {
    create: "bg-green-100 text-green-700",
    update: "bg-blue-100 text-blue-700",
    delete: "bg-red-100 text-red-700",
    escalate: "bg-amber-100 text-amber-700",
    auto_stage_change: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="p-4 sm:p-6 bg-white rounded-lg max-h-96 overflow-y-auto custom-scrollbar">
      {isLoading ? (
        <div className="flex justify-center py-8"><Spinner /></div>
      ) : entries.length === 0 ? (
        <p className="text-center text-gray-400 py-8 text-sm">No audit entries</p>
      ) : (
        <ul className="space-y-3">
          {entries.map((e) => (
            <li key={e.id} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-gray-500">{(e.user_name || "S")[0].toUpperCase()}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-gray-800 text-sm">{e.user_name || "system"}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${actionColors[e.action] || "bg-gray-100 text-gray-600"}`}>
                    {e.action?.replace(/_/g, " ")}
                  </span>
                  <span className="text-xs text-gray-400 ml-auto">
                    {e.created_at ? new Date(e.created_at).toLocaleString() : ""}
                  </span>
                </div>
                {e.changes && (
                  <p className="text-xs text-gray-500 mt-1 truncate">{e.changes}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CommunicationsTab({ patientId }) {
  const [comms, setComms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [noteText, setNoteText] = useState("");
  const [sending, setSending] = useState(false);
  const BASE_URL = import.meta.env.VITE_SERVER_BASE_URL || "";

  useEffect(() => {
    fetch(`${BASE_URL}/patients/${patientId}/communications?page=1&size=50`, { credentials: "include" })
      .then((r) => r.json())
      .then((d) => { setComms(d.data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [patientId]);

  const addNote = async () => {
    if (!noteText.trim()) return;
    setSending(true);
    try {
      const res = await fetch(`${BASE_URL}/patients/${patientId}/communications/note`, {
        method: "POST", credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: noteText }),
      });
      if (res.ok) {
        const d = await res.json();
        setComms((prev) => [{ ...d.data, type: "note", direction: "internal", source: "communication", id: `comm-${d.data.id}` }, ...prev]);
        setNoteText("");
        toast.success("Note added");
      }
    } catch { /* ignore */ }
    setSending(false);
  };

  const typeIcons = { note: "N", call: "C", email: "E", sms: "S", stage_change: "S" };
  const typeColors = {
    note: "bg-blue-100 text-blue-700",
    call: "bg-green-100 text-green-700",
    email: "bg-purple-100 text-purple-700",
    stage_change: "bg-amber-100 text-amber-700",
  };

  return (
    <div className="bg-white rounded-lg">
      {/* Add Note */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex gap-2">
          <input
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addNote()}
            placeholder="Add an internal note..."
            className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button onClick={addNote} disabled={sending || !noteText.trim()}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-1">
            <Send className="w-3 h-3" /> Send
          </button>
        </div>
      </div>

      {/* Timeline */}
      <div className="p-4 max-h-80 overflow-y-auto custom-scrollbar">
        {loading ? (
          <div className="flex justify-center py-8"><Spinner /></div>
        ) : comms.length === 0 ? (
          <p className="text-center text-gray-400 py-8 text-sm">No communications yet</p>
        ) : (
          <ul className="space-y-3">
            {comms.map((c) => (
              <li key={c.id} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold ${typeColors[c.type] || "bg-gray-100 text-gray-600"}`}>
                  {typeIcons[c.type] || "?"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-gray-800 text-sm">{c.subject || c.type}</span>
                    {c.direction && (
                      <span className="text-xs text-gray-400 capitalize">{c.direction}</span>
                    )}
                    <span className="text-xs text-gray-400 ml-auto">
                      {c.created_at ? new Date(c.created_at).toLocaleString() : ""}
                    </span>
                  </div>
                  {c.content && <p className="text-xs text-gray-600 mt-1">{c.content}</p>}
                  {c.agent_name && <p className="text-xs text-gray-400 mt-1">By: {c.agent_name}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default LeadsInfo;
