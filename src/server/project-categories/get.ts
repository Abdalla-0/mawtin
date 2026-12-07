"use server";
import prisma from "@/lib/prisma";
import { SortOption } from "@/types/common";

type Filters = {
  pageNumber?: number;
  search?: string;
  sort?: SortOption;
  pageSize?: number;
};
export const actionGetProjectCategories = async (
  locale: string,
  filters: Filters,
) => {
  const { pageNumber = 1, search, sort, pageSize = 10 } = filters;
  const skip = (pageNumber - 1) * pageSize;

  try {
    const where = {
      translations: {
        some: {
          language: locale,
          ...(search && {
            title: { contains: search, mode: "insensitive" as const },
          }),
        },
      },
    };

    const [categories, totalCount] = await prisma.$transaction([
      prisma.projectCategory.findMany({
        where,
        ...(pageSize && { take: pageSize }),
        ...(skip && { skip }),
        orderBy: { [sort?.field || "createdAt"]: sort?.order || "desc" },
        include: {
          translations: { where: { language: locale } },
        },
      }),
      prisma.projectCategory.count({ where }),
    ]);

    return { categories, totalCount };
  } catch (error) {
    console.log(error);
    return { categories: [], totalCount: 0 };
  }
};
export const actionGetSingleProjectCategory = async (slug: string, locale: string) => {
  try {
    const category = await prisma.projectCategory.findUnique({
      where: { slug },
      include: {
        translations: {
          where: { language: locale },
        },
      },
    });
    return category;
  } catch (error) {
    console.log(error);
  }
};
