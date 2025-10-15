import { Controller, type Control } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

type Option = { value: string; label: string };

type Props = {
  control: Control<any>;
  name: string;
  label: string;
  options: Option[];
};

export function FormRadioGroup({ control, name, label, options }: Props) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => (
          <>
            <RadioGroup
              value={field.value ?? ""}
              onValueChange={field.onChange}
              className="flex flex-wrap gap-4"
            >
              {options.map((opt) => (
                <label
                  key={opt.value}
                  className="inline-flex items-center gap-2 text-sm"
                >
                  <RadioGroupItem
                    value={opt.value}
                    aria-invalid={!!fieldState.error}
                  />
                  {opt.label}
                </label>
              ))}
            </RadioGroup>
            {fieldState.error && (
              <p className="text-xs text-red-600">{fieldState.error.message}</p>
            )}
          </>
        )}
      />
    </div>
  );
}
