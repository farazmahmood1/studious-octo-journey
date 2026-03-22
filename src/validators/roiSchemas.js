import { z } from "zod";

// ROI Calculator schema
export const roiCalculatorSchema = z.object({
  numberOfBeds: z
    .string()
    .optional()
    .transform((val) => (val === "" ? undefined : Number(val)))
    .refine((val) => val === undefined || (!isNaN(val) && val >= 0), {
      message: "Please enter a valid number of beds",
    }),
  numberOfPatients: z
    .string()
    .optional()
    .transform((val) => (val === "" ? undefined : Number(val)))
    .refine((val) => val === undefined || (!isNaN(val) && val >= 0), {
      message: "Please enter a valid number of patients",
    }),
  avgLoopsClosed: z
    .string()
    .min(1, { message: "Average loops closed per month is required" })
    .transform((val) => Number(val))
    .refine((val) => !isNaN(val) && val >= 0, {
      message: "Please enter a valid number",
    }),
  selectedCptCodes: z
    .array(z.string())
    .min(1, { message: "Please select at least one CPT code" }),
});
