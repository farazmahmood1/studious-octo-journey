import { useEffect, useState } from "react";
import { useUpdatePatientDayAvailablityMutation } from "@/redux/apis/patientsApi";
import { Check } from "lucide-react";
import toast from "react-hot-toast";

export default function DayAvailability({ id, existingDays, onClose }) {
  const daysList = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const quickSelectOptions = [
    { label: "Weekdays", value: "working_days" },
    { label: "Weekends", value: "weekends" },
    { label: "All Days", value: "all_week" },
  ];

  const [selectedDays, setSelectedDays] = useState([]);

  const [updateAvailability, { isLoading }] =
    useUpdatePatientDayAvailablityMutation();

  // 🧠 Pre-select the days that are already saved
  useEffect(() => {
    if (existingDays) {
      // Convert comma string → array → capitalize
      const formatted = existingDays
        .split(",")
        .map((d) => d.trim())
        .map((d) => d.charAt(0).toUpperCase() + d.slice(1));
      setSelectedDays(formatted);
    }
  }, [existingDays]);

  const handleQuickSelect = (option) => {
    if (option === "working_days") {
      setSelectedDays(daysList.slice(0, 5));
    } else if (option === "weekends") {
      setSelectedDays(["Saturday", "Sunday"]);
    } else {
      setSelectedDays([...daysList]);
    }
  };

  const handleSave = async () => {
    try {
      const formatted = selectedDays.map((d) => d.toLowerCase()).join(", ");
      await updateAvailability({
        patientId: id,
        dayAvailability: formatted,
      }).unwrap();
      if (onClose) onClose();
      toast.success("Day availability updated!");
    } catch (err) {
      toast.error("Something went wrong!");
      console.error("❌ Error updating availability:", err);
    }
  };

  return (
    <div className="space-y-4">
      {/* Title + Save */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-800">
          Day Availability
        </h3>
        <button
          onClick={handleSave}
          disabled={isLoading}
          className="text-xs bg-brand-hyperlink text-white px-3 py-1.5 rounded-md hover:bg-brand-hyperlink/90 transition disabled:opacity-50"
        >
          {isLoading ? "Saving..." : "Save"}
        </button>
      </div>

      {/* Quick Select */}
      <div className="flex flex-wrap gap-2">
        {quickSelectOptions.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => handleQuickSelect(opt.value)}
            className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition"
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {daysList.map((day) => {
          const isSelected = selectedDays.includes(day);
          return (
            <button
              key={day}
              type="button"
              onClick={() =>
                setSelectedDays((prev) =>
                  prev.includes(day)
                    ? prev.filter((d) => d !== day)
                    : [...prev, day]
                )
              }
              className={`group flex items-center justify-between px-3 py-2 rounded-md border transition ${
                isSelected
                  ? "bg-brand-hyperlink text-white border-brand-hyperlink"
                  : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span className="text-xs font-medium">{day}</span>
              {isSelected && <Check size={14} className="opacity-90" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
