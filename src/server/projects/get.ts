"use server";
import { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { IProjectOptions } from "@/types/project";

export const actionGetProjects = async (
  locale: string,
  {
    limit,
    category,
    pageNumber,
    search,
    sort = { field: "createdAt", order: "desc" },
  }: IProjectOptions = {},
) => {
  try {
    const where: Prisma.ProjectWhereInput = {
      isPublished: true,
      ...(search && {
        translations: {
          some: { title: { contains: search, mode: "insensitive" } },
        },
      }),
      ...(category && {
        categories: {
          some: {
            category: {
              slug: {
                contains: category,
                mode: "insensitive",
              },
              translations: {
                some: {
                  language: locale,
                },
              },
            },
          },
        },
      }),
    };
    const [projects, totalCount] = await Promise.all([
      prisma.project.findMany({
        where,
        ...(pageNumber && limit && { skip: (pageNumber - 1) * limit }),
        ...(limit && { take: limit }),
        include: {
          translations: { where: { language: locale } },
          categories: {
            include: {
              category: {
                include: { translations: { where: { language: locale } } },
              },
            },
          },
        },
        orderBy: { [sort.field]: sort.order },
      }),
      prisma.project.count({ where }),
    ]);
    return {
      projects,
      totalCount,
      totalPages: limit ? Math.ceil(totalCount / limit) : 1,
    };
  } catch (error) {
    console.log(error);
    return { success: false, message: "messages.error" };
  }
};

export async function getSearchProjects(locale: string, query: string) {
  if (!query) return [];

  const projects = await prisma.project.findMany({
    where: {
      OR: [
        {
          translations: {
            some: {
              title: {
                contains: query,
                mode: "insensitive",
              },
            },
          },
        },
        {
          slug: {
            contains: query,
            mode: "insensitive",
          },
        },
      ],
    },
    include: {
      translations: {
        where: {
          language: locale,
        },
      },
      categories: {
        include: {
          category: {
            include: {
              translations: {
                where: { language: locale },
              },
            },
          },
        },
      },
    },
  });

  return projects;
}

export const actionGetSingleProject = async (slug: string, locale: string) => {
  try {
    const project = await prisma.project.findUnique({
      where: { slug },
      include: {
        translations: {
          where: { language: locale },
        },
        categories: {
          include: {
            category: {
              include: {
                translations: {
                  where: { language: locale },
                },
              },
            },
          },
        },
      },
    });
    return project;
  } catch (error) {
    console.log(error);
  }
};

export async function actionGetProjectMetadata(slug: string, locale: string) {
  try {
    const project = await prisma.project.findUnique({
      where: { slug },
      select: {
        translations: {
          where: { language: locale },
          select: { title: true, description: true },
        },
        image: true,
        slug: true,
      },
    });
    if (!project)
      return { success: false, message: "shared.messages.productNotFound" };
    const data = {
      title: project.translations[0].title,
      description: project.translations[0].description,
      mainImage: project.image,
    };
    return { success: true, message: "shared.messages.success", data };
  } catch (error) {
    console.log(error);
    return { success: false, message: "shared.messages.error" };
  }
}
