"use client";

import { Control, useController } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { FormMessage } from "@/components/ui/form";
import { TProjectCategory } from "@/types/project";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

type Props = {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  categories: TProjectCategory[];
  label?: string;
};

const CategoriesSelect = ({ name, control, categories, label }: Props) => {
  const {
    field: { value = [], onChange },
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  // We extract the first element from the array to display it in the RadioGroup
  const selectedCategory = Array.isArray(value)
    ? (value[0] ?? "")
    : (value ?? "");

  return (
    <div className="space-y-3">
      {label && <Label>{label}</Label>}

      <RadioGroup
        value={selectedCategory}
        onValueChange={(categoryId) => onChange(categoryId ? [categoryId] : [])}
        className="flex items-center flex-wrap gap-3"
      >
        {categories?.map((category) => (
          <div key={category.id} className="flex items-center gap-2">
            <RadioGroupItem value={category.id} id={category.id} />
            <Label htmlFor={category.id} className="cursor-pointer">
              {category?.translations?.[0]?.title}
            </Label>
          </div>
        ))}
      </RadioGroup>

      {error && <FormMessage>{error.message}</FormMessage>}
    </div>
  );
};

export default CategoriesSelect;
