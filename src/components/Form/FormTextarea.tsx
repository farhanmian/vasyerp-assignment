import { Controller, type Control } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  control: Control<any>;
  name: string;
  label: string;
  placeholder?: string;
  rows?: number;
};

export function FormTextarea({
  control,
  name,
  label,
  placeholder,
  rows = 4,
}: Props) {
  return (
    <div className="space-y-1">
      <Label>{label}</Label>
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => (
          <>
            <Textarea
              {...field}
              rows={rows}
              placeholder={placeholder}
              aria-invalid={!!fieldState.error}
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
