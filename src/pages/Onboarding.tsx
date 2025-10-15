import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "@/store/module/index";
import {
  saveStep1,
  saveStep2,
  saveStep3,
  setCurrentStep,
  resetForm,
} from "@/store/module/slice/vendorFormSlice";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { vendorStep1Schema } from "../store/schemas/VendorFormStep1";
import { vendorStep2Schema } from "../store/schemas/VendorFormStep2";
import { vendorStep3Schema } from "../store/schemas/VendorFormStep3";
import {
  type VendorFormStep1,
  type VendorFormStep2,
  type VendorFormStep3,
} from "../store/types/form";

import { FormInput } from "../components/Form/FormInput";
import { FormTextarea } from "../components/Form/FormTextarea";
import { FormSelect } from "../components/Form/FormSelect";
import { FormCheckboxGroup } from "../components/Form/FormCheckboxGroup";
import { FormRadioGroup } from "../components/Form/FormRadioGroup";
import { FileUpload } from "../components/Form/FileUpload";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

type CompanyTypeOption = { value: string; label: string };

export default function Onboarding() {
  const dispatch = useDispatch();
  const { step1, step2, step3, currentStep } = useSelector(
    (s: RootState) => s.form
  );

  const [companyTypes, setCompanyTypes] = useState<CompanyTypeOption[]>([]);
  const [companyTypeLoading, setCompanyTypeLoading] = useState(false);
  const [ctError, setCtError] = useState<string | null>(null);

  const fetchCompanyTypes = async () => {
    try {
      setCompanyTypeLoading(true);
      setCtError(null);
      const res = await fetch("/mocks/companyTypes.json");
      if (!res.ok) throw new Error("Failed to fetch company types");
      const data: CompanyTypeOption[] = await res.json();
      console.log("company type res data", data);
      setCompanyTypes(data);
    } catch (e: any) {
      setCtError(e?.message ?? "Error fetching company types");
    } finally {
      setCompanyTypeLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanyTypes();
  }, []);

  const servicesOptions = useMemo(
    () => [
      { value: "logistics", label: "Logistics" },
      { value: "it_support", label: "IT Support" },
      { value: "manufacturing", label: "Manufacturing" },
      { value: "consulting", label: "Consulting" },
    ],
    []
  );

  const pricingOptions = [
    { value: "subscription", label: "Subscription" },
    { value: "one-time", label: "One-time" },
    { value: "pay-per-use", label: "Pay-per-use" },
  ];

  const currencyOptions = [
    { value: "INR", label: "INR" },
    { value: "USD", label: "USD" },
    { value: "EUR", label: "EUR" },
  ];

  // forms per step
  const f1 = useForm<VendorFormStep1>({
    resolver: zodResolver(vendorStep1Schema),
    defaultValues: step1,
    mode: "onChange",
  });
  const f2 = useForm<VendorFormStep2>({
    resolver: zodResolver(vendorStep2Schema),
    defaultValues: step2,
    mode: "onChange",
  });
  const f3 = useForm<VendorFormStep3>({
    resolver: zodResolver(vendorStep3Schema),
    defaultValues: step3,
    mode: "onChange",
  });

  useEffect(() => {
    f1.reset(step1);
  }, [step1]);
  useEffect(() => {
    f2.reset(step2);
  }, [step2]);
  useEffect(() => {
    f3.reset(step3);
  }, [step3]);

  const saveCurrentStep = async () => {
    if (currentStep === 1) {
      const ok = await f1.trigger();
      if (!ok) return false;
      dispatch(saveStep1(f1.getValues()));
      return true;
    }
    if (currentStep === 2) {
      const ok = await f2.trigger();
      if (!ok) return false;
      dispatch(saveStep2(f2.getValues()));
      return true;
    }
    if (currentStep === 3) {
      const ok = await f3.trigger();
      if (!ok) return false;
      dispatch(saveStep3(f3.getValues()));
      return true;
    }
    return false;
  };

  const onNext = async () => {
    const ok = await saveCurrentStep();
    if (!ok) return;
    if (currentStep < 3) dispatch(setCurrentStep((currentStep + 1) as 2 | 3));
  };

  const onPrev = () => {
    if (currentStep > 1) dispatch(setCurrentStep((currentStep - 1) as 1 | 2));
  };

  const onSaveStepOnly = async () => {
    await saveCurrentStep();
  };

  const [submitted, setSubmitted] = useState(false);
  const [previewJson, setPreviewJson] = useState<any>(null);

  const onSubmitAll = async () => {
    const ok1 = await f1.trigger();
    const ok2 = await f2.trigger();
    const ok3 = await f3.trigger();
    if (!ok1 || !ok2 || !ok3) return;
    dispatch(saveStep1(f1.getValues()));
    dispatch(saveStep2(f2.getValues()));
    dispatch(saveStep3(f3.getValues()));
    const payload = {
      step1: f1.getValues(),
      step2: f2.getValues(),
      step3: f3.getValues(),
    };
    console.log("FINAL SUBMIT", payload);
    setPreviewJson(payload);
    setSubmitted(true);
  };

  return (
    <div className="max-w-xl w-full">
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle className="text-xl text-center mb-5">
            Vendor Onboarding
          </CardTitle>
          <CardDescription>Step {currentStep} of 3</CardDescription>
          <div className="mt-2">
            <Progress value={(currentStep / 3) * 100} />
          </div>
        </CardHeader>
        <CardContent>
          {currentStep === 1 && (
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormInput
                  control={f1.control}
                  name="companyName"
                  label="Company Name"
                />
                <FormSelect
                  control={f1.control}
                  name="companyType"
                  label="Company Type"
                  options={companyTypes}
                  isLoading={companyTypeLoading}
                  errorText={ctError}
                  onRetry={fetchCompanyTypes}
                  placeholder="Select company type"
                />
                <FormInput
                  control={f1.control}
                  name="registrationNumber"
                  label="Registration Number"
                />
                <FormInput
                  control={f1.control}
                  name="establishedDate"
                  label="Established Date"
                  type="date"
                />
                <FormInput
                  control={f1.control}
                  name="employeeCount"
                  label="Employee Count"
                  type="number"
                />
                <FormInput
                  control={f1.control}
                  name="contactName"
                  label="Contact Person Name"
                />
                <FormInput
                  control={f1.control}
                  name="contactEmail"
                  label="Contact Email"
                  type="email"
                />
                <FormInput
                  control={f1.control}
                  name="contactPhone"
                  label="Contact Phone"
                  type="tel"
                />
                <div className="md:col-span-2">
                  <FileUpload
                    control={f1.control}
                    name="companyLogo"
                    label="Company Logo"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div />
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onSaveStepOnly}
                  >
                    Save Step
                  </Button>
                  <Button type="button" onClick={onNext}>
                    Next
                  </Button>
                </div>
              </div>
            </form>
          )}

          {currentStep === 2 && (
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <FormTextarea
                control={f2.control}
                name="address"
                label="Address Line"
              />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormSelect
                  control={f2.control}
                  name="country"
                  label="Country"
                  options={[
                    { value: "IN", label: "India" },
                    { value: "US", label: "United States" },
                    { value: "UK", label: "United Kingdom" },
                  ]}
                  placeholder="Select country"
                />
                <FormInput control={f2.control} name="state" label="State" />
                <FormInput
                  control={f2.control}
                  name="zipCode"
                  label="ZIP / PIN Code"
                />
                <FormInput
                  control={f2.control}
                  name="bankName"
                  label="Bank Name"
                />
                <FormInput
                  control={f2.control}
                  name="accountNumber"
                  label="Account Number"
                />
                <FormInput
                  control={f2.control}
                  name="ifsc"
                  label="IFSC / SWIFT Code"
                />
                <div className="md:col-span-2">
                  <FileUpload
                    control={f2.control}
                    name="bankProof"
                    label="Bank Proof Document"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <Button type="button" variant="outline" onClick={onPrev}>
                  Previous
                </Button>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onSaveStepOnly}
                  >
                    Save Step
                  </Button>
                  <Button type="button" onClick={onNext}>
                    Next
                  </Button>
                </div>
              </div>
            </form>
          )}

          {currentStep === 3 && (
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <FormCheckboxGroup
                control={f3.control}
                name="services"
                label="Services Offered"
                options={servicesOptions}
              />
              <FormRadioGroup
                control={f3.control}
                name="pricingModel"
                label="Pricing Model"
                options={pricingOptions}
              />
              <FormSelect
                control={f3.control}
                name="currency"
                label="Preferred Currency"
                options={currencyOptions}
              />
              <FormTextarea
                control={f3.control}
                name="notes"
                label="Additional Notes"
              />
              <FileUpload
                control={f3.control}
                name="finalDoc"
                label="Final Document (e.g., KYC Proof)"
              />

              <div className="flex items-center justify-between pt-2">
                <Button type="button" variant="outline" onClick={onPrev}>
                  Previous
                </Button>
                <div className="flex gap-3">
                  <Button type="button" variant="default" onClick={onSubmitAll}>
                    Submit
                  </Button>
                </div>
              </div>
            </form>
          )}
          {submitted && (
            <div className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-green-700">
                    Success! Preview below
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="max-h-96 overflow-auto rounded bg-muted p-3 text-xs">
                    {JSON.stringify(previewJson, null, 2)}
                  </pre>
                  <div className="mt-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setSubmitted(false);
                        setPreviewJson(null);
                        dispatch(resetForm());
                        dispatch(setCurrentStep(1));
                      }}
                    >
                      Reset Form
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
