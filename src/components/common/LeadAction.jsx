import { useEffect, useState } from "react";
import {
  MoreVertical,
  Eye,
  PhoneCall,
  MessageCircle,
  TrendingDown,
  X,
  Phone,
  Mail,
  Layers,
} from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useCreateTransactionMutation } from "@/redux/apis/transactionsApi";
import { useForm } from "react-hook-form";
import { useUpdateEscalateMutation } from "@/redux/apis/patientsApi";

export function LeadAction({ patient, refetch }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [escalateOpen, setEscalateOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("Follow-up Required");
  const [selectedStage, setSelectedStage] = useState(patient?.loopStage || "");

  useEffect(() => {
    setSelectedStage(patient?.loopStage || "");
  }, [patient]);

  const [cptModalOpen, setCptModalOpen] = useState(false);

  const statuses = [
    "Picked",
    "Not Pick",
    "Coming Hospital",
    "Not Coming Hospital",
    "Follow-up Required",
    "Not Interested",
  ];

  const handleCopy = (value, label) => {
    if (!value) {
      toast.error(`${label} not available`);
      return;
    }
    navigator.clipboard
      .writeText(value)
      .then(() => toast.success(`${label} copied!`))
      .catch(() => toast.error(`Failed to copy ${label}`));
  };

  const { register, handleSubmit, reset } = useForm();
  const [createTransaction, { isLoading }] = useCreateTransactionMutation();

  const onCPTSubmit = async (data) => {
    try {
      const payload = {
        patient_id: patient.id,
        cpt_code: data.cpt_code,
        revenue: Number(data.revenue),
        department: patient.department,
        loop_stage: patient.loopStage,
      };

      await createTransaction(payload).unwrap();
      toast.success("Loop closed successfully ✅");
      setCptModalOpen(false);
      refetch();
      reset();
    } catch (err) {
      toast.error("Failed to close loop");
      console.error("Transaction error:", err);
    }
  };

  const [updateEscalation] = useUpdateEscalateMutation();

  const handleEscalation = async () => {
    try {
      await updateEscalation({ patientId: patient.id }).unwrap();
      toast.success("Patient escalated successfully ✅");
      setEscalateOpen(false);
      refetch();
    } catch (error) {
      console.error("Escalation Error:", error);
      toast.error("Failed to escalate patient");
    }
  };

  const handleStatus = async () => {
    if (!selectedStage) {
      toast.error("Please select a stage");
      return;
    }

    try {
      const data = {
        target_stage: selectedStage,
        notes: selectedStatus,
      };

      await updateEscalation({ patientId: patient.id, data }).unwrap();
      toast.success("Status Changed successfully ✅");
      setModalOpen(false);
      setSelectedStage("");
      refetch();
    } catch (error) {
      console.error("Escalation Error:", error);
      toast.error("Failed to escalate patient");
    }
  };

  const flow_stages = [
    "Diagnosis & Discharge",
    "Routed",
    "Outreach",
    "Follow-Up",
    "Escalation",
    "Closed & Coded",
  ];

  const currentStage = patient.loopStage;
  const currentIndex = flow_stages.indexOf(currentStage);

  let nextStage = null;

  if (currentIndex !== -1) {
    if (currentIndex === flow_stages.length - 1) {
      nextStage = flow_stages[0];
    } else {
      nextStage = flow_stages[currentIndex + 1];
    }
  }

  return (
    <>
      {/* ---------- POPOVER ---------- */}
      <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          align="end"
          className="w-44 sm:w-48 px-1 py-2 bg-white border border-gray-200 shadow-lg rounded-sm"
        >
          <div className="flex flex-col">
            {/* View */}
            <Link to={`/dashboard/leads/info/${patient.id}`}>
              <Button
                onClick={() => setPopoverOpen(false)}
                variant="ghost"
                size="sm"
                className="justify-start h-9 sm:h-8 px-3 text-sm text-gray-700 hover:bg-gray-50 rounded-md mb-1"
              >
                <Eye
                  className="h-4 w-4 mr-2"
                  style={{ color: "rgba(4, 153, 203, 1)" }}
                />
                View
              </Button>
            </Link>

            <div className="border-t border-gray-200 my-1"></div>

            <div className="px-3 py-1">
              <span className="text-xs text-gray-500 font-medium">Options</span>
            </div>

            {/* Call */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setModalOpen(true);
                setPopoverOpen(false);
              }}
              className="justify-start h-9 sm:h-8 px-3 text-sm text-gray-700 hover:bg-gray-50 rounded-md"
            >
              <PhoneCall
                className="h-4 w-4 mr-3"
                style={{ color: "rgba(4, 153, 203, 1)" }}
              />
              Call
            </Button>

            {/* Message */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setModalOpen(true);
                setPopoverOpen(false);
              }}
              className="justify-start h-9 sm:h-8 px-3 text-sm text-gray-700 hover:bg-gray-50 rounded-md"
            >
              <MessageCircle
                className="h-4 w-4 mr-3"
                style={{ color: "rgba(4, 153, 203, 1)" }}
              />
              Message
            </Button>

            {/* Escalate - ✅ Controlled */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setPopoverOpen(false);
                setTimeout(() => setEscalateOpen(true), 80); // 👈 small delay
              }}
              className="justify-start h-9 sm:h-8 px-3 text-sm text-gray-700 hover:bg-gray-50 rounded-md cursor-pointer"
            >
              <TrendingDown
                className="h-4 w-4 mr-3"
                style={{ color: "rgba(4, 153, 203, 1)" }}
              />
              Escalate
            </Button>
            {patient.loopStage !== "Routed" &&
              patient.loopStage !== "Discharge" && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setPopoverOpen(false);
                    setTimeout(() => setCptModalOpen(true), 80);
                  }}
                  className="justify-start h-9 sm:h-8 px-3 text-sm text-gray-700 hover:bg-gray-50 rounded-md cursor-pointer"
                >
                  <X
                    className="h-4 w-4 mr-3"
                    style={{ color: "rgba(4, 153, 203, 1)" }}
                  />
                  Close
                </Button>
              )}
          </div>
        </PopoverContent>
      </Popover>

      <Dialog open={escalateOpen} onOpenChange={setEscalateOpen}>
        <DialogContent className="w-[480px]">
          <DialogHeader>
            <DialogTitle>Escalation</DialogTitle>
            <DialogDescription>
              {`Are you sure you want to escalate to “${nextStage}”?`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setEscalateOpen(false)}
              className="border-gray-300 text-gray-600 hover:bg-gray-100"
            >
              Close
            </Button>

            <Button
              className="bg-brand-hyperlink-light hover:bg-brand-hyperlink"
              type="submit"
              onClick={handleEscalation}
            >
              Escalate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg p-6 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between border-b border-gray-400 pb-3">
              <h1 className="text-brand-text-dark font-semibold text-lg">
                Call / Message Status
              </h1>
              <button
                onClick={() => setModalOpen(false)}
                className="text-brand-text-muted hover:text-brand-text-dark"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-3 pt-6 px-6">
              <div className="flex items-center gap-2 border border-gray-400 rounded-lg px-3 py-2">
                <Phone className="text-brand-hyperlink w-5 h-5" />
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="flex-1 outline-none text-sm text-brand-text-dark cursor-not-allowed"
                  readOnly
                  value={patient.contactNumber}
                />
                <Layers
                  onClick={() =>
                    handleCopy(patient.contactNumber, "Phone number")
                  }
                  className="text-brand-hyperlink w-5 h-5 cursor-pointer"
                />
              </div>

              <div className="flex items-center gap-2 border border-gray-400 rounded-lg px-3 py-2">
                <Mail className="text-brand-hyperlink w-5 h-5" />
                <input
                  type="email"
                  placeholder="Email here..."
                  className="flex-1 outline-none text-sm text-brand-text-dark cursor-not-allowed"
                  readOnly
                  value={patient.email}
                />
                <Layers
                  onClick={() => handleCopy(patient.email, "Email")}
                  className="text-brand-hyperlink w-5 h-5 cursor-pointer"
                />
              </div>
              <Select value={selectedStage} onValueChange={setSelectedStage}>
                <SelectTrigger className="w-full border border-gray-400">
                  <SelectValue placeholder="Select Stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Diagnosis & Discharge">
                    Discharge & Discharge
                  </SelectItem>
                  <SelectItem value="Routed">Routed</SelectItem>
                  <SelectItem value="Outreach">Outreach</SelectItem>
                  <SelectItem value="Follow-Up">Follow-Up</SelectItem>
                  <SelectItem value="Escalation">Escalation</SelectItem>
                  <SelectItem value="Closed & Coded">Closed & Coded</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid sm:grid-cols-2 gap-2 mt-6 px-6">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-4 py-2 text-sm rounded-lg border transition ${
                    selectedStatus === status
                      ? "bg-brand-hyperlink text-white border-brand-hyperlink"
                      : "bg-brand-blue-light text-brand-text-muted border-gray-400 hover:bg-brand-hyperlink-bg"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center mt-8">
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 border border-gray-400 rounded-lg text-brand-text-muted hover:bg-brand-blue-light"
              >
                Cancel
              </button>
              <button
                onClick={handleStatus}
                className="px-5 py-2 bg-brand-hyperlink text-white font-medium rounded-lg hover:bg-brand-hyperlink-dark"
              >
                Save Data
              </button>
            </div>
          </div>
        </div>
      )}

      {cptModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-sm p-5 rounded-2xl shadow-lg">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-sm text-gray-500">{patient.name}</p>
              </div>
              <p className="text-sm text-gray-500">
                {new Date().toLocaleString("en-US", {
                  month: "short",
                  day: "2-digit",
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })}
              </p>
            </div>

            {/* FORM START */}
            <form onSubmit={handleSubmit(onCPTSubmit)}>
              <div className="mb-3 flex items-center justify-between">
                <label className="block text-lg font-medium text-gray-700 mb-1">
                  CPT
                </label>
                <input
                  type="text"
                  placeholder="e.g: CPT 99496"
                  className="w-2/3 border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-hyperlink"
                  {...register("cpt_code", {
                    required: "CPT code is required",
                  })}
                />
              </div>

              {/* Earned */}
              <div className="mb-3 flex items-center justify-between">
                <label className="block text-base font-medium text-gray-700 mb-1">
                  Earned
                </label>
                <input
                  type="number"
                  placeholder="e.g: 2585"
                  className="w-2/3 border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-hyperlink"
                  {...register("revenue", {
                    required: "Earned amount is required",
                  })}
                />
              </div>

              <p className="text-xs text-gray-500 mb-5">
                Other billable actions detected (coming soon).
              </p>

              <div className="flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setCptModalOpen(false)}
                  className="px-4 py-2 border border-gray-400 rounded-lg text-gray-600 hover:bg-gray-100 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-4 py-2 bg-brand-hyperlink-light text-white rounded-lg text-sm hover:bg-brand-hyperlink"
                >
                  {isLoading ? "Saving..." : "Close Loop"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
