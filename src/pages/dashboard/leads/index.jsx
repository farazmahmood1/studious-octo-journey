import CountdownTimer from "@/components/common/CountdownTimer";
import { LeadAction } from "@/components/common/LeadAction";
import Pagination from "@/components/common/Pagination";
import Spinner from "@/components/common/Spinner";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn, formatPhone } from "@/lib/utils";
import {
  useCreatePatientMutation,
  useGetPatientsQuery,
} from "@/redux/apis/patientsApi";
import { newLeadSchema } from "@/validators/leadSchema";
import {
  Check,
  ChevronDown,
  Clock5,
  Download,
  LayoutGrid,
  LayoutList,
  Mail,
  Phone,
  Plus,
  Search,
  User,
} from "lucide-react";
import React, { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useDebounce } from "use-debounce";

const leads = [];

// Filter options
const specialities = [
  { value: "cardiology", label: "Cardiology" },
  { value: "neurology", label: "Neurology" },
  { value: "gynecology", label: "Gynecology" },
  { value: "orthopedics", label: "Orthopedics" },
  { value: "general medicine", label: "General Medicine" },
];

const loopStages = [
  { value: "Diagnosis & Discharge", label: "Diagnosis & Discharge" },
  { value: "Routed", label: "Routed" },
  { value: "Outreach", label: "Outreach" },
  { value: "Follow up", label: "Follow Up" },
  { value: "Escalation", label: "Escalation" },
  { value: "Closed & Coded", label: "Closed & Coded" },
];

const slaUrgencies = [
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

// Filter Component
function FilterSelect({ label, options, value, setValue, icon: Icon }) {
  const [open, setOpen] = useState(false);

  const displayLabel =
    options.find((opt) => opt.value === value)?.label || "All";

  return (
    <div className="flex flex-col">
      <h1 className="text-brand-text-muted mb-1 text-sm">{label}</h1>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-[180px] sm:w-[200px] justify-between text-brand-text-muted"
          >
            {displayLabel}
            {Icon ? (
              <Icon className="opacity-50 w-4 h-4" />
            ) : (
              <ChevronDown className="opacity-50 w-4 h-4" />
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0">
          <Command>
            <CommandInput placeholder={`Search ${label}...`} className="h-9" />
            <CommandList>
              <CommandEmpty>No option found.</CommandEmpty>
              <CommandGroup>
                {options.map((opt) => (
                  <CommandItem
                    key={opt.value}
                    value={opt.value}
                    onSelect={(currentValue) => {
                      setValue(currentValue === value ? "" : currentValue);
                      setOpen(false);
                    }}
                    className="capitalize"
                  >
                    {opt.label}
                    {value === opt.value && (
                      <Check className="ml-auto w-4 h-4" />
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
const DashboardLeads = () => {
  const navigate = useNavigate();
  const [createPatient, { isLoading: isCreating }] = useCreatePatientMutation();
  const [isNewLeadModalOpen, setIsNewLeadModalOpen] = useState(false);
  const [newLeadData, setNewLeadData] = useState({
    patient_name: "",
    department: "",
    loop_stage: "",
    email: "",
    contact_number: "",
    diagnosis: "",
    previous_history: "",
    responsible_role: "",
    // availability: "",
    clinic_npi: "",
    clinic_name: "",
    risk_level: 1,
  });
  const [formErrors, setFormErrors] = useState({});
  const [speciality, setSpeciality] = useState("");
  const [loopStage, setLoopStage] = useState("");
  const [slaUrgency, setSlaUrgency] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 800);
  const [view, setView] = useState("list");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Map filter values to their display labels to match backend expectations (case-sensitive)
  const specialityLabelByValue = React.useMemo(
    () => Object.fromEntries(specialities.map((o) => [o.value, o.label])),
    []
  );
  // Normalize loop stage to backend expected canonical values
  const loopStageBackendByValue = React.useMemo(
    () => ({
      escalation: "Escalation",
      "closed & coded": "Closed & Coding",
      "diagnosis & discharge": "Discharge",
      routed: "Routed",
      outreach: "Outreach",
      "follow up": "Follow-Up",
    }),
    []
  );

  // Build query params for patients API
  const queryParams = React.useMemo(() => {
    const qp = {
      page: currentPage,
      size: itemsPerPage,
    };
    if (debouncedSearch) qp.search = debouncedSearch;
    if (speciality)
      qp.department = specialityLabelByValue[speciality] || speciality;

    if (loopStage)
      qp.loop_stage = loopStageBackendByValue[loopStage] || loopStage;

    const slaUrgencyToRiskLevel = {
      low: 1,
      medium: 2,
      high: 3,
    };

    if (slaUrgency) {
      qp.risk_level = slaUrgencyToRiskLevel[slaUrgency] || slaUrgency;
    }

    return qp;
  }, [
    currentPage,
    itemsPerPage,
    debouncedSearch,
    speciality,
    loopStage,
    slaUrgency,
    specialityLabelByValue,
    loopStageBackendByValue,
  ]);

  // Fetch patients from API using RTK Query
  const {
    data: patientsRes,
    isLoading: patientsLoading,
    refetch,
  } = useGetPatientsQuery(queryParams, { refetchOnMountOrArgChange: true });

  // Transform API data to match the component's expected format
  const apiLeads = React.useMemo(() => {
    if (!patientsRes?.data) return [];
    return patientsRes.data.map((patient) => ({
      id: patient.id,
      name: patient.patient_name,
      specialty: patient.department,
      loopStage: patient.loop_stage,
      slaTimeLeft: patient.time_left || "00:00:00",
      cptRevenue: `$${patient.revenue_earned || 0}`,
      risks: `${patient.risk_level || patient.risk_percentage || 0}%`,
      contactedBy: patient.last_contacted_by?.split("T")[0] || "Unknown",
      team: patient.clinic_name || "Agent",
      dateTime: patient.discharge_date || "",
      email: patient.email,
      contactNumber: patient.contact_number,
      diagnosis: patient.diagnosis,
      previousHistory: patient.previous_history,
      responsibleRole: patient.responsible_role,
      availability: patient.availability,
      clinicNpi: patient.clinic_npi,
      slaTimeHours: patient.sla_time_hours,
      slaDeadline: patient.sla_deadline,
      airtableId: patient.airtable_id,
      createdAt: patient.created_at,
      updatedAt: patient.updated_at,
      lastSyncedAt: patient.last_synced_at,
      slaTime: patient.sla_time,
      riskPercentage: patient.risk_percentage,
    }));
  }, [patientsRes?.data]);

  // Filtered Leads (use API results as source when available)
  const filteredLeads = useMemo(() => {
    if (apiLeads.length) {
      // Server has already applied speciality, loopStage, risk_level filters
      return apiLeads;
    }
    // Else, apply client-side for local data fallback
    return leads.filter((lead) => {
      return (
        (speciality ? lead.specialty === speciality : true) &&
        (loopStage ? lead.loopStage === loopStage : true) &&
        (debouncedSearch
          ? lead.name.toLowerCase().includes(debouncedSearch.toLowerCase())
          : true)
      );
    });
  }, [apiLeads, speciality, loopStage, debouncedSearch]);

  // Pagination logic: prefer server pagination when available
  const totalPages =
    patientsRes?.pagination?.pages ||
    Math.ceil(filteredLeads.length / itemsPerPage);
  const paginatedLeads = useMemo(() => {
    if (apiLeads.length) return apiLeads; // server already returned the current page
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredLeads.slice(startIndex, endIndex);
  }, [filteredLeads, currentPage, itemsPerPage, apiLeads]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [speciality, loopStage, slaUrgency, debouncedSearch]);

  const handleCreateLead = async () => {
    try {
      const validatedData = newLeadSchema.parse(newLeadData);
      await createPatient(validatedData).unwrap();

      setIsNewLeadModalOpen(false);
      setNewLeadData({
        patient_name: "",
        department: "",
        loop_stage: "",
        email: "",
        contact_number: "",
        diagnosis: "",
        previous_history: "",
        responsible_role: "",
        // availability: "",
        clinic_npi: "",
        clinic_name: "",
        risk_level: 1,
      });
      setFormErrors({});
      refetch();
      toast.success("Patient created successfully!");
    } catch (error) {
      if (error.name === "ZodError") {
        const errorsObj = {};
        error.issues.forEach((issue) => {
          errorsObj[issue.path[0]] = issue.message;
        });
        setFormErrors(errorsObj);
        return;
      }

      console.error("Failed to create lead:", error);
      toast.error("Failed to create patient");
    }
  };

  const handleInputChange = (field, value) => {
    setNewLeadData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // ✅ Clear error for the field being edited
    setFormErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };

  // Show loading state when fetching patients
  if (patientsLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <Spinner />
      </div>
    );
  }

  const FormError = ({ message }) =>
    message ? <p className="text-red-500 text-sm">{message}</p> : null;

  return (
    <div className="space-y-6 w-full max-w-full overflow-x-hidden">
      {/* Header Row */}
      <div className="flex flex-wrap items-start sm:items-center justify-between text-sm text-brand-text-muted gap-4">
        <div>
          <h1 className="text-brand-text-dark text-xl font-bold">Leads</h1>
          <p className="text-brand-hyperlink font-bold text-sm">All Leads</p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={`${import.meta.env.VITE_SERVER_BASE_URL}/patients/export/csv${speciality || loopStage ? '?' : ''}${speciality ? `department=${encodeURIComponent(specialities.find(s => s.value === speciality)?.label || speciality)}` : ''}${speciality && loopStage ? '&' : ''}${loopStage ? `loop_stage=${encodeURIComponent(loopStages.find(s => s.value === loopStage)?.label || loopStage)}` : ''}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 cursor-pointer sm:px-5 sm:py-3 text-brand-hyperlink border border-brand-hyperlink hover:bg-brand-hyperlink hover:text-white rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <Download className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="font-medium">Export CSV</span>
          </a>
          <Dialog open={isNewLeadModalOpen} onOpenChange={setIsNewLeadModalOpen}>
          <DialogTrigger asChild>
            <button className="px-4 py-2 cursor-pointer sm:px-5 sm:py-3 text-white bg-brand-hyperlink hover:opacity-90 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-hyperlink-dark">
              <Plus className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="font-medium">New Lead</span>
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Lead</DialogTitle>
              <DialogDescription>
                Fill in the patient information to create a new lead.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="patient_name">Patient Name *</Label>
                  <Input
                    id="patient_name"
                    value={newLeadData.patient_name}
                    onChange={(e) =>
                      handleInputChange("patient_name", e.target.value)
                    }
                    placeholder="Enter patient name"
                  />
                  <FormError message={formErrors.patient_name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newLeadData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="Enter email address"
                  />
                  <FormError message={formErrors.email} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contact_number">Contact Number</Label>

                  <Input
                    id="contact_number"
                    value={newLeadData.contact_number}
                    onChange={(e) =>
                      handleInputChange(
                        "contact_number",
                        formatPhone(e.target.value)
                      )
                    }
                    placeholder="(555) 123-4567"
                  />

                  <FormError message={formErrors.contact_number} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department *</Label>
                  <Select
                    value={newLeadData.department}
                    onValueChange={(value) =>
                      handleInputChange("department", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {specialities.map((spec) => (
                        <SelectItem key={spec.value} value={spec.value}>
                          {spec.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormError message={formErrors.department} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="loop_stage">Loop Stage *</Label>
                  <Select
                    value={newLeadData.loop_stage}
                    onValueChange={(value) =>
                      handleInputChange("loop_stage", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select loop stage" />
                    </SelectTrigger>
                    <SelectContent>
                      {loopStages.map((stage) => (
                        <SelectItem key={stage.value} value={stage.value}>
                          {stage.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormError message={formErrors.loop_stage} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="risk_level">Risk Level *</Label>

                  <Select
                    value={String(newLeadData.risk_level)}
                    onValueChange={(value) =>
                      handleInputChange("risk_level", parseInt(value))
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
                  <Label htmlFor="clinic_name">Clinic Name</Label>
                  <Input
                    id="clinic_name"
                    value={newLeadData.clinic_name}
                    onChange={(e) =>
                      handleInputChange("clinic_name", e.target.value)
                    }
                    placeholder="Enter clinic name"
                  />
                  <FormError message={formErrors.clinic_name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clinic_npi">Clinic NPI</Label>
                  <Input
                    id="clinic_npi"
                    value={newLeadData.clinic_npi}
                    onChange={(e) =>
                      handleInputChange("clinic_npi", e.target.value)
                    }
                    placeholder="Enter clinic NPI"
                  />
                  <FormError message={formErrors.clinic_npi} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="responsible_role">Responsible Role</Label>
                <Input
                  id="responsible_role"
                  value={newLeadData.responsible_role}
                  onChange={(e) =>
                    handleInputChange("responsible_role", e.target.value)
                  }
                  placeholder="Enter responsible role"
                />
                <FormError message={formErrors.responsible_role} />
              </div>

              {/* <div className="space-y-2">
                <Label htmlFor="availability">Availability</Label>
                <Input
                  id="availability"
                  value={newLeadData.availability}
                  onChange={(e) =>
                    handleInputChange("availability", e.target.value)
                  }
                  placeholder="Enter availability"
                />
                <FormError message={formErrors.availability} />
              </div> */}

              <div className="space-y-2">
                <Label htmlFor="diagnosis">Diagnosis</Label>
                <Textarea
                  id="diagnosis"
                  value={newLeadData.diagnosis}
                  onChange={(e) =>
                    handleInputChange("diagnosis", e.target.value)
                  }
                  placeholder="Enter diagnosis information"
                  rows={3}
                  className="max-w-[450px]"
                />
                <div className="text-right text-xs text-gray-500 mt-1">
                  {newLeadData.diagnosis?.length}/100
                </div>
                <FormError message={formErrors.diagnosis} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="previous_history">Previous History</Label>
                <Textarea
                  id="previous_history"
                  value={newLeadData.previous_history}
                  onChange={(e) =>
                    handleInputChange("previous_history", e.target.value)
                  }
                  placeholder="Enter previous medical history"
                  className="max-w-[450px]"
                  rows={3}
                />
                <div className="text-right text-xs text-gray-500 mt-1">
                  {newLeadData.previous_history?.length}/500
                </div>
                <FormError message={formErrors.previous_history} />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setIsNewLeadModalOpen(false)}
                disabled={isCreating}
              >
                Cancel
              </Button>
              <Button
                variant="auth"
                className="w-32"
                onClick={handleCreateLead}
                // disabled={
                //   isCreating ||
                //   !newLeadData.patient_name ||
                //   !newLeadData.department ||
                //   !newLeadData.loop_stage
                // }
              >
                {isCreating ? "Creating..." : "Create Lead"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Left Filters */}
        <div className="flex flex-wrap gap-4">
          <FilterSelect
            label="Speciality"
            options={specialities}
            value={speciality}
            setValue={setSpeciality}
          />
          <FilterSelect
            label="SLA Urgency"
            options={slaUrgencies}
            value={slaUrgency}
            setValue={setSlaUrgency}
            icon={Clock5}
          />
          <FilterSelect
            label="Loop Stage"
            options={loopStages}
            value={loopStage}
            setValue={setLoopStage}
          />
        </div>

        {/* Right Filters */}
        <div className="flex sm:flex-row gap-3 sm:items-center">
          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-text-muted" />
            <input
              type="text"
              placeholder="Search leads..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 w-full shadow-xs outline-none bg-white pl-10 rounded-md text-brand-text-dark focus:ring-2 focus:ring-brand-hyperlink"
            />
          </div>

          {/* View Switch */}
          <div className="flex items-center bg-white border border-gray-400 rounded-md w-24">
            <button
              onClick={() => setView("grid")}
              className={cn(
                "flex items-center justify-center w-12 h-10 rounded-md cursor-pointer",
                view === "grid"
                  ? "bg-brand-hyperlink-bg text-brand-hyperlink"
                  : "text-brand-text-muted hover:bg-brand-hyperlink-bg hover:text-brand-hyperlink"
              )}
            >
              <LayoutGrid
                className="w-5 h-5"
                fill={view === "grid" ? "#0499CB" : "none"}
              />
            </button>
            <button
              onClick={() => setView("list")}
              className={cn(
                "flex items-center justify-center w-12 h-10 rounded-md cursor-pointer",
                view === "list"
                  ? "bg-brand-hyperlink-bg text-brand-hyperlink"
                  : "text-brand-text-muted hover:bg-brand-hyperlink-bg hover:text-brand-hyperlink"
              )}
            >
              <LayoutList
                className="w-5 h-5"
                fill={view === "list" ? "#0499CB" : "none"}
              />
            </button>
          </div>
        </div>
      </div>

      {/* List View */}
      {view === "list" && (
        <>
          {paginatedLeads.length > 0 ? (
            <div className="space-y-4">
              {paginatedLeads.map((lead, index) => {
                const riskValue = parseInt(lead.riskPercentage);
                const urgencyLevel = riskValue > 50 ? "High" : "Low";

                return (
                  <div
                    key={index}
                    className="bg-white w-full rounded-xl p-4 shadow-sm"
                  >
                    {/* Desktop Layout - Single Row (1280px and above) */}
                    <div className="hidden min-[1280px]:flex min-[1280px]:items-center justify-between min-[1280px]:gap-4">
                      {/* Name */}
                      <div
                        className="w-[140px] flex-shrink-0 font-medium text-brand-text-dark cursor-pointer hover:underline"
                        onClick={() =>
                          navigate(`/dashboard/leads/info/${lead.id}`)
                        }
                      >
                        {lead.name.length > 12
                          ? lead.name.slice(0, 12) + "..."
                          : lead.name}
                      </div>

                      {/* Specialty */}
                      <div className="w-[110px] flex-shrink-0">
                        <p className="mb-1 text-xs text-brand-text-muted">
                          Specialty
                        </p>
                        <p className="font-medium text-sm text-brand-text-dark truncate">
                          {lead.specialty}
                        </p>
                      </div>

                      {/* Loop Stage */}
                      <div className="w-[100px] flex-shrink-0">
                        <p className="mb-1 text-xs text-brand-text-muted">
                          Loop Stage
                        </p>
                        <p className="font-medium text-sm text-brand-text-dark">
                          {lead.loopStage}
                        </p>
                      </div>

                      {/* SLA Time Left */}
                      <div className="w-[80px] flex-shrink-0">
                        <p className="mb-1 text-xs text-brand-text-muted">
                          SLA Time Left
                        </p>
                        <CountdownTimer timeString={lead.slaTimeLeft} />
                      </div>

                      {/* CPT Revenue */}
                      <div className="w-[80px] flex-shrink-0">
                        <p className="mb-1 text-xs text-brand-text-muted">
                          CPT Revenue
                        </p>
                        <p className="font-medium text-sm text-brand-text-dark">
                          {lead.cptRevenue}
                        </p>
                      </div>

                      {/* Risks */}

                      <div className="w-[80px] flex-shrink-0">
                        <p className="mb-1 text-xs text-brand-text-muted">
                          Risks
                        </p>
                        <span
                          className={`px-3 py-1 text-xs rounded font-medium inline-block ${
                            urgencyLevel === "High"
                              ? "bg-destructive/10 text-destructive"
                              : "bg-brand-success-bg text-brand-success"
                          }`}
                        >
                          {lead.riskPercentage ? `${lead.riskPercentage}%` : 0}
                        </span>
                      </div>
                      {/* Last Contacted By */}
                      <div className="w-[180px] flex-shrink-0">
                        <p className="text-xs text-brand-text-muted mb-1">
                          Last Contacted By
                        </p>
                        <div className="flex items-center gap-2">
                          <User className="w-8 h-8 bg-brand-hyperlink text-white p-1 rounded-full flex-shrink-0" />
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-sm truncate">
                              {lead.contactedBy}
                            </p>
                            {lead.team && (
                              <p className="text-xs text-brand-text-muted truncate">
                                {lead.team}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="flex items-center gap-1">
                        {lead.contactNumber && (
                          <button
                            title={`Call ${lead.contactNumber}`}
                            onClick={(e) => { e.stopPropagation(); window.open(`tel:${lead.contactNumber}`); }}
                            className="p-1.5 rounded-md hover:bg-brand-hyperlink-bg text-brand-text-muted hover:text-brand-hyperlink transition-colors"
                          >
                            <Phone className="w-4 h-4" />
                          </button>
                        )}
                        {lead.email && (
                          <button
                            title={`Email ${lead.email}`}
                            onClick={(e) => { e.stopPropagation(); window.open(`mailto:${lead.email}`); }}
                            className="p-1.5 rounded-md hover:bg-brand-hyperlink-bg text-brand-text-muted hover:text-brand-hyperlink transition-colors"
                          >
                            <Mail className="w-4 h-4" />
                          </button>
                        )}
                        <LeadAction patient={lead} refetch={refetch} />
                      </div>
                    </div>

                    {/* Mobile/Tablet Layout - Stacked (below 1280px) */}
                    <div className="min-[1280px]:hidden space-y-4">
                      {/* Header Row */}
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className="font-medium text-brand-text-dark cursor-pointer hover:underline flex-1 min-w-0"
                          onClick={() =>
                            navigate(`/dashboard/leads/info/${lead.id}`)
                          }
                        >
                          {lead.name.length > 30
                            ? lead.name.slice(0, 30) + "..."
                            : lead.name}
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span
                            className={`px-3 py-1 text-xs rounded font-medium ${
                              urgencyLevel === "High"
                                ? "bg-destructive/10 text-destructive"
                                : "bg-brand-success-bg text-brand-success"
                            }`}
                          >
                            {lead.riskPercentage
                              ? `${lead.riskPercentage}%`
                              : 0}
                          </span>
                          {lead.contactNumber && (
                            <button
                              title="Call"
                              onClick={() => window.open(`tel:${lead.contactNumber}`)}
                              className="p-1.5 rounded-md hover:bg-brand-hyperlink-bg text-brand-text-muted hover:text-brand-hyperlink transition-colors"
                            >
                              <Phone className="w-4 h-4" />
                            </button>
                          )}
                          {lead.email && (
                            <button
                              title="Email"
                              onClick={() => window.open(`mailto:${lead.email}`)}
                              className="p-1.5 rounded-md hover:bg-brand-hyperlink-bg text-brand-text-muted hover:text-brand-hyperlink transition-colors"
                            >
                              <Mail className="w-4 h-4" />
                            </button>
                          )}
                          <LeadAction patient={lead} refetch={refetch} />
                        </div>
                      </div>

                      {/* Info Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-xs text-brand-text-muted mb-1">
                            Specialty
                          </p>
                          <p className="font-medium text-brand-text-dark truncate">
                            {lead.specialty}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-brand-text-muted mb-1">
                            Loop Stage
                          </p>
                          <p className="font-medium text-brand-text-dark">
                            {lead.loopStage}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-brand-text-muted mb-1">
                            SLA Time Left
                          </p>
                          <CountdownTimer timeString={lead.slaTimeLeft} />
                        </div>

                        <div>
                          <p className="text-xs text-brand-text-muted mb-1">
                            CPT Revenue
                          </p>
                          <p className="font-medium text-brand-text-dark">
                            {lead.cptRevenue}
                          </p>
                        </div>
                      </div>

                      {/* Last Contacted By */}
                      <div>
                        <p className="text-xs text-brand-text-muted mb-2">
                          Last Contacted By
                        </p>
                        <div className="flex items-center gap-2">
                          <User className="w-8 h-8 bg-brand-hyperlink text-white p-1 rounded-full flex-shrink-0" />
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-sm truncate">
                              {lead.contactedBy}
                            </p>
                            {lead.team && (
                              <p className="text-xs text-brand-text-muted truncate">
                                {lead.team}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 py-16 text-center">
              <Mail className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">Not Found</p>
              <p className="text-gray-400 text-sm mt-1">
                Try adjusting your filters or search criteria
              </p>
            </div>
          )}
        </>
      )}

      {/* Grid View */}
      {view === "grid" && (
        <>
          {paginatedLeads.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {paginatedLeads.map((lead, index) => {
                const riskValue = parseInt(lead.riskPercentage);
                const urgencyLevel = riskValue > 50 ? "High" : "Low";
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl  shadow-sm p-4 border-none flex flex-col gap-3"
                  >
                    {/* Top */}
                    <div className="flex items-center justify-between">
                      <h2
                        className="font-semibold text-brand-text-dark cursor-pointer"
                        onClick={() =>
                          navigate(`/dashboard/leads/info/${lead.id}`)
                        }
                      >
                        {lead.name.length > 10
                          ? lead.name.slice(0, 10) + "..."
                          : lead.name}
                      </h2>
                      <div className="flex items-center">
                        <div className="space-x-2">
                          <span
                            className={`px-3 py-1 text-xs rounded-sm font-medium ${
                              urgencyLevel === "High"
                                ? "bg-destructive/10 text-destructive"
                                : "bg-brand-success-bg text-brand-success"
                            }`}
                          >
                            {lead.riskPercentage
                              ? `${lead.riskPercentage}%`
                              : 0}
                          </span>
                          <span className="border-2 border-brand-hyperlink text-sm px-1.5 py-0.5 rounded-sm font-medium">
                            <select className="text-brand-hyperlink font-semibold bg-transparent border-none outline-none">
                              <option value="">Ortho</option>
                            </select>
                          </span>
                        </div>
                        <LeadAction patient={lead} refetch={refetch} />
                      </div>
                    </div>

                    {/* Middle */}
                    <div className="text-sm text-brand-text-muted space-y-2">
                      <div className="flex justify-between">
                        <span className="text-brand-text-muted">
                          Loop Stage
                        </span>
                        <span className="font-medium text-brand-text-dark">
                          {lead.loopStage}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-brand-text-muted">
                          SLA Time Left
                        </span>
                        <span className="font-medium">{lead.slaTimeLeft}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-brand-text-muted">
                          CPT Revenue
                        </span>
                        <span className="font-medium text-brand-text-dark">
                          {lead.cptRevenue}
                        </span>
                      </div>
                    </div>

                    {/* Quick Contact */}
                    <div className="flex items-center gap-2">
                      {lead.contactNumber && (
                        <button
                          title={`Call ${lead.contactNumber}`}
                          onClick={() => window.open(`tel:${lead.contactNumber}`)}
                          className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-brand-hyperlink-bg text-brand-hyperlink hover:bg-brand-hyperlink hover:text-white transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" /> Call
                        </button>
                      )}
                      {lead.email && (
                        <button
                          title={`Email ${lead.email}`}
                          onClick={() => window.open(`mailto:${lead.email}`)}
                          className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-brand-hyperlink-bg text-brand-hyperlink hover:bg-brand-hyperlink hover:text-white transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" /> Email
                        </button>
                      )}
                    </div>

                    <hr
                      className="border-t border-gray-300"
                      style={{
                        borderStyle: "dashed",
                        borderImage:
                          "repeating-linear-gradient(to right, gray 0, gray 2px, transparent 4px, transparent 10px) 1",
                      }}
                    />

                    {/* Bottom */}
                    <p className="text-brand-text-muted text-sm font-bold">
                      Last Contacted By
                    </p>
                    <div className="flex items-center gap-2">
                      <User className="w-8 h-8 bg-brand-hyperlink text-white p-1 rounded-full" />
                      <div>
                        <p className="text-sm">{lead.contactedBy}</p>
                        {lead.team && (
                          <p className="text-xs text-brand-text-muted">
                            {lead.team}
                          </p>
                        )}
                      </div>
                      <span className="ml-auto text-xs text-brand-text-muted">
                        {lead.dateTime}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 py-16 text-center">
              <Mail className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">Not Found</p>
              <p className="text-gray-400 text-sm mt-1">
                Try adjusting your filters or search criteria
              </p>
            </div>
          )}
        </>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          itemsPerPage={itemsPerPage}
          totalItems={patientsRes?.pagination?.total || filteredLeads.length}
        />
      )}
    </div>
  );
};

export default DashboardLeads;
