"use server";

import { Routes } from "@/constants/enums";
import { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { uploadImage } from "@/lib/uploadImage";
import { AuthRequired, generateSlug } from "@/lib/utils";
import { addProjectSchema } from "@/validation/project";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../server-utils";
import { parseProjectFormData } from "@/lib/project";

export const actionAddProject = async (formData: FormData) => {
  try {
    await requireAdmin();
    const locale = formData.get("locale") as string;
    const imageFile = formData.get("image") as File | null;
    const galleryFiles = formData.getAll("gallery") as File[];
    const galleryOrders = formData.getAll("galleryOrders[]");

    const validation = addProjectSchema.safeParse(
      parseProjectFormData(formData),
    );

    if (!validation.success) {
      return {
        success: false,
        message: validation.error.issues[0].message,
      };
    }
    const { data } = validation;
    const slug = generateSlug(data.name);

    let imageUrl = "";

    if (imageFile && imageFile.size > 0) {
      imageUrl = await uploadImage({
        file: imageFile,
        folder: "projects",
        publicId: slug,
      });
    }

    if (!imageUrl) return { success: false, message: "messages.error" };

    // uploading new gallery photos
    const uploadedGallery: { url: string; order: number }[] = [];

    for (let i = 0; i < galleryFiles.length; i++) {
      const file = galleryFiles[i];
      if (file && file.size > 0) {
        const url = await uploadImage({
          file,
          folder: "projects/gallery",
          publicId: `${slug}-gallery-${i + 1}`,
        });
        uploadedGallery.push({
          url,
          order: Number(galleryOrders[i]) || i + 1,
        });
      }
    }

    // sort the images and extract the links only to save them in Prisma
    const sortedGalleryUrls = uploadedGallery
      .sort((a, b) => a.order - b.order)
      .map((item) => item.url);

    await prisma.project.create({
      data: {
        slug,
        name: data.name,
        image: imageUrl,
        gallery: sortedGalleryUrls,
        price: data.price,
        listingType: data.listingType,
        area: data.area,
        bedrooms: data.bedrooms,
        bathrooms: data.bathrooms,
        parking: data.parking,
        location: data.location,
        mapUrl: data.mapUrl,
        features: data.features,
        isFeatured: data.isFeatured,
        isPublished: data.isPublished,
        translations: {
          create: {
            language: locale,
            title: data.translations[0].title,
            description: data.translations[0].description,
            longDescription: data.translations[0].longDescription,
          },
        },
        categories: {
          create: data.categories.map((categoryId) => ({
            categoryId,
          })),
        },
      },
    });
    revalidatePath(Routes.ADMIN_PROJECTS);

    return { success: true, message: "messages.productAdded" };
  } catch (error) {
    if (error instanceof AuthRequired) {
      return {
        success: false,
        message: error.message,
      };
    }
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { success: false, message: "messages.slugExists" };
    }
    console.log(error);
    return { success: false, message: "messages.error" };
  }
};
