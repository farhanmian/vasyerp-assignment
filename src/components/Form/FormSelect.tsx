import { Controller, type Control } from "react-hook-form";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

type Option = { value: string; label: string };

type Props = {
  control: Control<any>;
  name: string;
  label: string;
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
  isLoading?: boolean;
  errorText?: string | null;
  onRetry?: () => void;
};

export function FormSelect({
  control,
  name,
  label,
  options,
  placeholder,
  disabled,
  isLoading,
  errorText,
  onRetry,
}: Props) {
  return (
    <div className="space-y-1">
      <Label className="mb-1.5">{label}</Label>
      {isLoading ? (
        <div className="text-sm text-muted-foreground">Loading...</div>
      ) : errorText ? (
        <div className="flex items-center gap-2">
          <p className="text-sm text-red-600">{errorText}</p>
          {onRetry && (
            <button
              type="button"
              className="text-sm underline"
              onClick={onRetry}
            >
              Retry
            </button>
          )}
        </div>
      ) : (
        <Controller
          control={control}
          name={name}
          render={({ field, fieldState }) => (
            <>
              <Select
                value={
                  field.value && field.value !== "" ? field.value : undefined
                }
                onValueChange={(v: string) => field.onChange(v)}
                disabled={disabled}
              >
                <SelectTrigger aria-invalid={!!fieldState.error}>
                  <SelectValue placeholder={placeholder ?? "Select..."} />
                </SelectTrigger>
                <SelectContent>
                  {options
                    .filter((opt) => opt.value !== "")
                    .map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              {fieldState.error && (
                <p className="text-xs text-red-600">
                  {fieldState.error.message}
                </p>
              )}
            </>
          )}
        />
      )}
    </div>
  );
}
