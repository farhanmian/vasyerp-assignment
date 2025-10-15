import { z } from "zod";

export const vendorStep2Schema = z.object({
  address: z.string().min(1, "Address is required"),
  country: z.string().min(1, "Country is required"),
  state: z.string().optional(),
  zipCode: z.string().min(1, "ZIP / PIN Code is required"),
  bankName: z.string().min(1, "Bank Name is required"),
  accountNumber: z.string().min(1, "Account Number is required"),
  ifsc: z.string().optional(),
  bankProof: z
    .object({
      idbKey: z.string(),
      name: z.string(),
      size: z.number(),
      type: z.string(),
    })
    .nullable()
    .optional(),
});

export type VendorStep2Schema = z.infer<typeof vendorStep2Schema>;
