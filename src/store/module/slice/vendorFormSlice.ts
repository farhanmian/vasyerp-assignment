import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type {
  VendorFormState,
  VendorFormStep1,
  VendorFormStep2,
  VendorFormStep3,
} from "../../types/form";

const initialState: VendorFormState = {
  step1: {
    companyName: "",
    companyType: undefined,
    registrationNumber: undefined,
    establishedDate: undefined,
    employeeCount: undefined,
    contactName: "",
    contactEmail: "",
    contactPhone: undefined,
    companyLogo: null,
  },
  step2: {
    address: "",
    country: "",
    state: undefined,
    zipCode: "",
    bankName: "",
    accountNumber: "",
    ifsc: undefined,
    bankProof: null,
  },
  step3: {
    services: [],
    pricingModel: "subscription",
    currency: "INR",
    declaration: false,
    notes: "",
    finalDoc: null,
  },
  currentStep: 1,
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    saveStep1(state, action: PayloadAction<Partial<VendorFormStep1>>) {
      state.step1 = { ...state.step1, ...action.payload };
    },
    saveStep2(state, action: PayloadAction<Partial<VendorFormStep2>>) {
      state.step2 = { ...state.step2, ...action.payload };
    },
    saveStep3(state, action: PayloadAction<Partial<VendorFormStep3>>) {
      state.step3 = { ...state.step3, ...action.payload };
    },
    setCurrentStep(state, action: PayloadAction<1 | 2 | 3>) {
      state.currentStep = action.payload;
    },
    resetForm() {
      return initialState;
    },
  },
});

export const { saveStep1, saveStep2, saveStep3, setCurrentStep, resetForm } =
  formSlice.actions;
export default formSlice.reducer;
