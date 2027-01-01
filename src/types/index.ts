// Import libraries
import { z } from "zod";

// Type Patient
export type Patient = PatientFormValues & {
  id: string;
  createdAt: Date;
}

export type DraftPatient = Omit<Patient, "id" | "createdAt">;

// Validation schema with zod
export const patientFormSchema = z.object({
  name: z.string().trim().min(1, "Patient name is required").max(60, "Name is too long"),
  species: z.enum(["dog", "cat", "bird", "reptile", "other"]),
  sex: z.enum(["male", "female", "unknown"]),
  birthDate: z
    .date({ error: "Birth date is required" })
    .max(new Date(), "Birth date cannot be in the future"),
  owner: z.string().trim().min(1, "An owner must be assigned"),
  phone: z.string().trim().min(10, "Phone number is required"),
  notes: z.string().trim().max(1000),
});

// Infer typescript type from schema 
export type PatientFormValues = z.infer<typeof patientFormSchema>;