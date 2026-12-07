"use server";

import { Routes } from "@/constants/enums";
import prisma from "@/lib/prisma";
import { uploadImage } from "@/lib/uploadImage";
import { AuthRequired } from "@/lib/utils";
import { updateProjectSchema } from "@/validation/project";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../server-utils";
import { parseProjectFormData } from "@/lib/project";

export const actionUpdateProject = async (formData: FormData, id: string) => {
  try {
    await requireAdmin();
    const locale = formData.get("locale") as string;
    const imageFile = formData.get("image") as File | null;
    const galleryFiles = formData.getAll("gallery") as File[];
    const galleryOrders = formData.getAll("galleryOrders[]");
    const remainingExistingGalleryRaw = formData.get(
      "remainingExistingGallery",
    ) as string;
    const remainingExistingGallery: { url: string; order: number }[] =
      JSON.parse(remainingExistingGalleryRaw || "[]");

    const validation = updateProjectSchema.safeParse(
      parseProjectFormData(formData),
    );

    if (!validation.success) {
      return {
        success: false,
        message: validation.error.issues[0].message,
      };
    }
    const { data } = validation;

    const project = await prisma.project.findUnique({ where: { id } });
    if (!project)
      return { success: false, message: "messages.productNotFound" };

    let imageUrl;

    if (imageFile && imageFile.size > 0) {
      imageUrl = await uploadImage({
        file: imageFile,
        folder: "projects",
        publicId: project.slug,
      });
    }

    // merge remaining old photos with uploaded new photos
    const allGalleryItems: { url: string; order: number }[] = [
      ...remainingExistingGallery,
    ];

    for (let i = 0; i < galleryFiles.length; i++) {
      const file = galleryFiles[i];
      if (file && file.size > 0) {
        const url = await uploadImage({
          file,
          folder: "projects/gallery",
          publicId: `${project.slug}-gallery-${Date.now()}-${i + 1}`,
        });
        allGalleryItems.push({
          url,
          order: Number(galleryOrders[i]) || i + 1,
        });
      }
    }

    // sorting and preparing the final matrix of links
    const finalGalleryUrls = allGalleryItems
      .sort((a, b) => a.order - b.order)
      .map((item) => item.url);

    await prisma.project.update({
      where: { id },
      data: {
        price: data.price,
        ...(imageUrl && { image: imageUrl }),
        gallery: finalGalleryUrls,
        listingType: data.listingType,
        area: data.area ?? null,
        bedrooms: data.bedrooms ?? null,
        bathrooms: data.bathrooms ?? null,
        parking: data.parking ?? null,
        location: data.location,
        mapUrl: data.mapUrl ?? "",
        features: data.features,
        isFeatured: data.isFeatured,
        isPublished: data.isPublished,
        translations: {
          upsert: {
            where: { projectId_language: { projectId: id, language: locale } },
            update: {
              title: data.translations[0].title,
              description: data.translations[0].description,
              longDescription: data.translations[0].longDescription,
            },
            create: {
              language: locale,
              title: data.translations[0].title,
              description: data.translations[0].description,
              longDescription: data.translations[0].longDescription,
            },
          },
        },
        categories: {
          deleteMany: {},
          create: data.categories.map((categoryId) => ({
            categoryId,
          })),
        },
      },
    });
    revalidatePath(Routes.ADMIN_PROJECTS);

    return { success: true, message: "messages.productUpdated" };
  } catch (error) {
    if (error instanceof AuthRequired) {
      return {
        success: false,
        message: error.message,
      };
    }
    console.log(error);
    return { success: false, message: "messages.error" };
  }
};
