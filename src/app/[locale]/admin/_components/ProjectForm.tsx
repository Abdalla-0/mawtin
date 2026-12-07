"use client";

import { InputComponent } from "@/components/shared/FormComponents";
import CheckboxComponent from "@/components/shared/FormComponents/CheckboxComponent";
import SelectComponent from "@/components/shared/FormComponents/SelectComponent";
import TextareaComponent from "@/components/shared/FormComponents/TextareaComponent";
import UploadImage from "@/components/shared/FormComponents/UploadImage";
import UploadImages from "@/components/shared/FormComponents/UploadImages";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { actionAddProject } from "@/server/projects";
import { actionUpdateProject } from "@/server/projects/update";
import { TProjectCategory, TProject } from "@/types/project";
import {
  addProjectSchema,
  TProjectFormInput,
  TProjectSchema,
  updateProjectSchema,
} from "@/validation/project";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import BtnBack from "./BtnBack";
import CategoriesCheckboxes from "./CategoriesCheckboxes";
import FeaturesInput from "./FeaturesInput";

type Props = {
  type: "add" | "update";
  project?: TProject;
  categories: TProjectCategory[];
};

const ProjectForm = ({ type, project, categories }: Props) => {
  const t = useTranslations("forms");
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();

  const form = useForm<TProjectFormInput, unknown, TProjectSchema>({
    resolver: zodResolver(
      type === "add" ? addProjectSchema : updateProjectSchema,
    ),
    defaultValues: {
      image: project?.image ?? "",
      gallery:
        project?.gallery?.map((url, index) => ({
          id: `existing-${index}`,
          url,
          order: index + 1,
        })) ?? [],
      name: project?.name ?? "",
      price: project?.price ?? 0,
      listingType: project?.listingType ?? "SALE",
      area: project?.area,
      bedrooms: project?.bedrooms,
      bathrooms: project?.bathrooms,
      parking: project?.parking,
      location: project?.location ?? "",
      mapUrl: project?.mapUrl ?? "",
      features: project?.features ?? [],
      isFeatured: project?.isFeatured ?? false,
      isPublished: project?.isPublished ?? false,
      categories: project?.categories
        ? project.categories.map((cat) => cat.categoryId)
        : [],
      translations: project?.translations?.map((tr) => ({
        title: tr.title ?? "",
        description: tr.description ?? "",
        longDescription: tr.longDescription ?? "",
      })) ?? [{ title: "", description: "", longDescription: "" }],
    },
  });

  const onSubmit = (data: TProjectSchema) => {
    startTransition(async () => {
      const formData = new FormData();

      const galleryItems = data.gallery ?? [];
      const newFiles = galleryItems.filter((item) => item.file instanceof File);
      const existingUrls = galleryItems
        .filter((item) => !item.file)
        .map((item) => ({ url: item.url, order: item.order }));

      newFiles.forEach((item) => {
        if (item.file) {
          formData.append("gallery", item.file);
          formData.append("galleryOrders[]", String(item.order));
        }
      });

      formData.append("remainingExistingGallery", JSON.stringify(existingUrls));

      Object.entries(data).forEach(([key, value]) => {
        if (key === "gallery") return;
        if (
          key === "translations" ||
          key === "categories" ||
          key === "features"
        ) {
          formData.append(key, JSON.stringify(value));
        } else if (key === "image" && value instanceof File) {
          formData.append(key, value);
        } else if (value !== undefined && value !== null && value !== "") {
          formData.append(key, String(value));
        }
      });
      formData.append("locale", locale);

      if (type === "add") {
        const res = await actionAddProject(formData);
        if (res.success) {
          toast.success(t(res.message));
          form.reset();
        } else {
          toast.error(t(res.message));
        }
      } else if (type === "update") {
        const res = await actionUpdateProject(formData, String(project?.id));
        if (res.success) {
          toast.success(t(res.message));
        } else {
          toast.error(t(res.message));
        }
      }
    });
  };

  return (
    <Form {...form}>
      <form
        className="grid md:grid-cols-[auto_1fr] gap-10"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <UploadImage
          control={form.control}
          name="image"
          label="Upload Image"
          currentImage={project?.image as string | null}
        />
        <div className="min-w-0 space-y-6">
          <InputComponent
            control={form.control}
            name="name"
            label={t("labels.slug")}
            placeholder={t("placeholders.preferEnglish")}
            disabled={type === "update"}
          />
          <InputComponent
            control={form.control}
            name="translations.0.title"
            label={t("labels.title")}
          />
          <TextareaComponent
            control={form.control}
            name="translations.0.description"
            label={t("labels.description")}
          />

          <TextareaComponent
            control={form.control}
            name="translations.0.longDescription"
            label={t("labels.longDescription")}
          />

          <div className="grid sm:grid-cols-2 gap-6">
            <InputComponent
              control={form.control}
              name="price"
              label={t("labels.price")}
              type="number"
            />
            <SelectComponent
              control={form.control}
              name="listingType"
              label={t("labels.listingType")}
              triggerClassName="w-full"
              options={[
                { value: "SALE", label: t("labels.sale") },
                { value: "RENT", label: t("labels.rent") },
              ]}
            />
            <InputComponent
              control={form.control}
              name="area"
              label={t("labels.area")}
              type="number"
            />
            <InputComponent
              control={form.control}
              name="bedrooms"
              label={t("labels.bedrooms")}
              type="number"
            />
            <InputComponent
              control={form.control}
              name="bathrooms"
              label={t("labels.bathrooms")}
              type="number"
            />
            <InputComponent
              control={form.control}
              name="parking"
              label={t("labels.parking")}
              type="number"
            />
            <InputComponent
              control={form.control}
              name="location"
              label={t("labels.location")}
            />
            <InputComponent
              control={form.control}
              name="mapUrl"
              label={t("labels.mapUrl")}
              placeholder="https://"
            />
          </div>

          <FeaturesInput
            control={form.control}
            name="features"
            label={t("labels.features")}
            placeholder={t("placeholders.addFeature")}
          />

          <CategoriesCheckboxes
            name="categories"
            control={form.control}
            categories={categories}
            label={t("labels.categories")}
          />
          <UploadImages control={form.control} name="gallery" />

          <div className="flex flex-wrap gap-6">
            <CheckboxComponent
              control={form.control}
              name="isFeatured"
              label={t("labels.isFeatured")}
            />
            <CheckboxComponent
              control={form.control}
              name="isPublished"
              label={t("labels.isPublished")}
            />
          </div>

          <Button
            size="lg"
            type="submit"
            className="mt-6 text-xl font-medium w-full"
            disabled={isPending}
          >
            {t(isPending ? "messages.loading" : "actions.save")}
          </Button>
          <BtnBack title={t("actions.back")} isPending={isPending} />
        </div>
      </form>
    </Form>
  );
};

export default ProjectForm;
