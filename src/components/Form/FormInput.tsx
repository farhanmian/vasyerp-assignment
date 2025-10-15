import { Controller, type Control } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

type Props = {
  control: Control<any>;
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
};

export function FormInput({
  control,
  name,
  label,
  type = "text",
  placeholder,
}: Props) {
  return (
    <div className="space-y-1">
      <Label className="mb-1.5">{label}</Label>
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => (
          <>
            <Input
              {...field}
              type={type}
              placeholder={placeholder}
              aria-invalid={!!fieldState.error}
              onChange={(e) =>
                field.onChange(
                  type === "number"
                    ? e.target.value === ""
                      ? ""
                      : Number(e.target.value)
                    : e.target.value
                )
              }
            />
            {fieldState.error && (
              <p className="text-xs text-red-600">{fieldState.error.message}</p>
            )}
          </>
        )}
      />
    </div>
  );
}
