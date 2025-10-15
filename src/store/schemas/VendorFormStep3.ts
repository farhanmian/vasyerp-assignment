import { z } from "zod";

export const vendorStep3Schema = z.object({
  services: z.array(z.string()).min(1, "Select at least one service"),
  pricingModel: z.enum(["subscription", "one-time", "pay-per-use"]),
  currency: z.enum(["INR", "USD", "EUR", ""]).default(""),
  declaration: z.boolean().default(false),
  notes: z.string().optional(),
  finalDoc: z
    .object({
      idbKey: z.string(),
      name: z.string(),
      size: z.number(),
      type: z.string(),
    })
    .nullable()
    .optional(),
});

export type VendorStep3Schema = z.infer<typeof vendorStep3Schema>;
