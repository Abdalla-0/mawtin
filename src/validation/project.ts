import z from "zod";
import { imageSchema } from "./image";
import { gallerySchema } from "./gallery";

const projectTranslationsSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.title.required" }),

  description: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.description.required" }),

  longDescription: z.string().trim().optional(),
});

const projectSchema = z.object({
  image: imageSchema(),
  gallery: gallerySchema(),

  name: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.name.required" }),

  price: z.coerce
    .number()
    .min(0, { message: "forms.validations.price.required" }),

  listingType: z.enum(["SALE", "RENT"]),

  area: z.coerce.number().positive().optional(),
  bedrooms: z.coerce.number().int().min(0).optional(),
  bathrooms: z.coerce.number().int().min(0).optional(),
  parking: z.coerce.number().int().min(0).optional(),

  location: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.location.required" }),

  mapUrl: z.string().trim().optional(),

  features: z.array(z.string().trim().min(1)).default([]),

  categories: z
    .array(z.string())
    .min(1, { message: "forms.validations.category.required" }),

  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),

  translations: z.array(projectTranslationsSchema),
});

export const addProjectSchema = projectSchema.extend({
  image: imageSchema(true),
});

export const updateProjectSchema = projectSchema.extend({
  image: imageSchema(),
});

export type TProjectSchema = z.infer<typeof projectSchema>;
export type TProjectFormInput = z.input<typeof projectSchema>;
