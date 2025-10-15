import { z } from "zod";

export const vendorStep1Schema = z.object({
  companyName: z.string().min(1, "Company Name is required"),
  companyType: z.string().optional(),
  registrationNumber: z.string().optional(),
  establishedDate: z.string().optional(),
  employeeCount: z
    .union([z.number().int().nonnegative(), z.nan()])
    .optional()
    .transform((v) =>
      typeof v === "number" && !Number.isNaN(v) ? v : undefined
    ),
  contactName: z.string().min(1, "Contact Name is required"),
  contactEmail: z.email("Invalid email"),
  contactPhone: z
    .string()
    .optional()
    .refine((v) => !v || v.replace(/\D/g, "").length >= 6, "Minimum 6 digits"),
  companyLogo: z
    .object({
      idbKey: z.string(),
      name: z.string(),
      size: z.number(),
      type: z.string(),
    })
    .nullable()
    .optional(),
});

export type VendorStep1Schema = z.infer<typeof vendorStep1Schema>;
