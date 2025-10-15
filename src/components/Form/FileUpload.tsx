import { useRef, useState } from "react";
import { Controller, type Control } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { idbPutBlob, idbGetBlob, idbDelete } from "../../lib/idb";
import type { FileMeta } from "../../store/types/form";

type Props = {
  control: Control<any>;
  name: string;
  label: string;
};

function makeKey(prefix: string, file: File) {
  return `${prefix}-${Date.now()}-${crypto.randomUUID()}-${file.name}`;
}

export function FileUpload({ control, name, label }: Props) {
  const [previewName, setPreviewName] = useState<string>("");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="space-y-1">
      <Label className="mb-1.5">{label}</Label>
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => {
          const value: FileMeta | null | undefined = field.value;
          const currentName = value?.name ?? previewName;

          const onSelect = async (file?: File) => {
            if (!file) {
              if (value?.idbKey) await idbDelete(value.idbKey);
              field.onChange(null);
              setPreviewName("");
              return;
            }
            const key = makeKey(name, file);
            await idbPutBlob(key, file);
            const meta: FileMeta = {
              idbKey: key,
              name: file.name,
              size: file.size,
              type: file.type,
            };
            field.onChange(meta);
            setPreviewName(file.name);
          };

          const handleChange = async (
            e: React.ChangeEvent<HTMLInputElement>
          ) => {
            const f = e.target.files?.[0];
            await onSelect(f);
            e.target.value = "";
          };

          const handleRemove = async () => {
            if (value?.idbKey) await idbDelete(value.idbKey);
            field.onChange(null);
            setPreviewName("");
          };

          return (
            <>
              <input
                ref={inputRef}
                type="file"
                className="hidden"
                onChange={handleChange}
              />
              <div
                role="button"
                tabIndex={0}
                onClick={() => inputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ")
                    inputRef.current?.click();
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={async (e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const file = e.dataTransfer.files?.[0];
                  await onSelect(file);
                }}
                className={`flex flex-col items-center justify-center gap-2 rounded-md border p-3 text-center transition-colors cursor-pointer ${
                  isDragging
                    ? "border-primary/70 bg-primary/5"
                    : "border-dashed border-muted-foreground/30 hover:border-muted-foreground/60"
                }`}
              >
                <div className="text-sm font-medium">
                  {currentName
                    ? "File selected"
                    : "Click to upload or drag and drop"}
                </div>
                <div className="text-xs text-muted-foreground">
                  {currentName ? currentName : "PDF, PNG, JPG up to ~10MB"}
                </div>
                {currentName && (
                  <div className="mt-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleRemove}
                    >
                      Remove
                    </Button>
                  </div>
                )}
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

export async function loadBlobByMeta(meta?: FileMeta | null) {
  if (!meta?.idbKey) return undefined;
  return idbGetBlob(meta.idbKey);
}
