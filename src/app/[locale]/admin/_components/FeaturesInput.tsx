"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import { useState } from "react";
import { Control, FieldValues, Path } from "react-hook-form";

type FeaturesInputProps<T extends FieldValues> = {
  name: Path<T>;
  label?: string;
  placeholder?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<T, any, any>;
};

const FeaturesInput = <T extends FieldValues>({
  name,
  label,
  placeholder,
  control,
}: FeaturesInputProps<T>) => {
  const [draft, setDraft] = useState("");

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const items: string[] = Array.isArray(field.value) ? field.value : [];

        const addItem = () => {
          const value = draft.trim();
          if (!value || items.includes(value)) return;
          field.onChange([...items, value]);
          setDraft("");
        };

        return (
          <FormItem>
            {label && <FormLabel>{label}</FormLabel>}
            <FormControl>
              <Input
                value={draft}
                placeholder={placeholder}
                className="placeholder:text-muted"
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addItem();
                  }
                }}
                onBlur={addItem}
              />
            </FormControl>
            {items.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {items.map((item, index) => (
                  <span
                    key={item}
                    className="flex items-center gap-1 rounded-full bg-muted/20 px-3 py-1 text-sm"
                  >
                    {item}
                    <button
                      type="button"
                      aria-label="Remove"
                      onClick={() =>
                        field.onChange(items.filter((_, i) => i !== index))
                      }
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};

export default FeaturesInput;
