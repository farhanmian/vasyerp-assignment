export type FileMeta = {
  idbKey: string;
  name: string;
  size: number;
  type: string;
};

export type VendorFormStep1 = {
  companyName: string;
  companyType?: string;
  registrationNumber?: string;
  establishedDate?: string;
  employeeCount?: number;
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  companyLogo?: FileMeta | null;
};

export type VendorFormStep2 = {
  address: string;
  country: string;
  state?: string;
  zipCode: string;
  bankName: string;
  accountNumber: string;
  ifsc?: string;
  bankProof?: FileMeta | null;
};

export type VendorFormStep3 = {
  services: string[];
  pricingModel: "subscription" | "one-time" | "pay-per-use";
  currency?: "INR" | "USD" | "EUR" | "" | undefined;
  declaration?: boolean;
  notes?: string;
  finalDoc?: FileMeta | null;
};

export type VendorFormState = {
  step1: VendorFormStep1;
  step2: VendorFormStep2;
  step3: VendorFormStep3;
  currentStep: 1 | 2 | 3;
};
