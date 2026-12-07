import z from "zod";

const categoryTranslationsSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.title.required" }),
});

export const projectCategorySchema = z.object({
  name: z.string().trim().min(1, { message: "forms.validations.slug.required" }),
  translations: z.array(categoryTranslationsSchema),
});

export type TProjectprojectCategorySchema = z.infer<typeof projectCategorySchema>;
