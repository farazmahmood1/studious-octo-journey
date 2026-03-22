import { z } from "zod";

const phoneRegex = /^\(\d{3}\)\s\d{3}-\d{4}$/;

export const newLeadSchema = z.object({
  patient_name: z
    .string()
    .min(1, "Patient name is required")
    .max(30, "Patient name must be at most 30 characters"),

  email: z.string().email("Invalid email format").optional().or(z.literal("")), // allow empty string

  contact_number: z
    .string()
    .regex(phoneRegex, "Please enter a valid US phone number"),

  clinic_name: z
    .string()
    .max(100, "Clinic name must be at most 100 characters")
    .optional()
    .or(z.literal("")),

  diagnosis: z
    .string()
    .max(100, "Diagnosis must be at most 100 characters")
    .optional()
    .or(z.literal("")),

  previous_history: z
    .string()
    .max(500, "Previous history must be at most 500 characters")
    .optional()
    .or(z.literal("")),

  department: z.string().min(1, "Department is required"),
  loop_stage: z.string().min(1, "Loop stage is required"),
  risk_level: z.number(),
  responsible_role: z.string().optional().or(z.literal("")),
  availability: z.string().optional().or(z.literal("")),
  clinic_npi: z.string().optional().or(z.literal("")),
});

export const editLeadSchema = z.object({
  patient_name: z
    .string()
    .min(1, "Patient name is required")
    .max(100, "Name is too long"),

  department: z.string().min(1, "Department is required"),

  diagnosis: z
    .string()
    .max(200, "Diagnosis should not exceed 200 characters")
    .optional()
    .or(z.literal("")),

  loop_stage: z.string().min(1, "Loop stage is required"),

  revenue_earned: z.preprocess((val) => {
    if (val === "" || val === null || val === undefined) return 0;
    return Number(val);
  }, z.number().min(0)),

  discharge_date: z
    .string()
    .optional()
    .refine((val) => !val || !isNaN(Date.parse(val)), {
      message: "Invalid discharge date",
    }),

  email: z.string().email("Invalid email format").optional().or(z.literal("")),

  contact_number: z
    .string()
    .regex(phoneRegex, "Please enter a valid US phone number"),

  previous_history: z
    .string()
    .max(500, "History can't exceed 500 characters")
    .optional(),

  risk_level: z.number(),
});
