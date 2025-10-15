import { Controller, type Control } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

type Option = { value: string; label: string };

type Props = {
  control: Control<any>;
  name: string;
  label: string;
  options: Option[];
};

export function FormCheckboxGroup({ control, name, label, options }: Props) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => {
          const values: string[] = field.value || [];
          const toggle = (val: string) => {
            const next = values.includes(val)
              ? values.filter((v) => v !== val)
              : [...values, val];
            field.onChange(next);
          };
          return (
            <>
              <div className="flex flex-wrap gap-3">
                {options.map((opt) => (
                  <label
                    key={opt.value}
                    className="inline-flex items-center gap-2 text-sm"
                  >
                    <Checkbox
                      checked={values.includes(opt.value)}
                      onCheckedChange={() => toggle(opt.value)}
                      aria-invalid={!!fieldState.error}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
              {fieldState.error && (
                <p className="text-xs text-red-600">
                  {fieldState.error.message}
                </p>
              )}
            </>
          );
        }}
      />
    </div>
  );
}
