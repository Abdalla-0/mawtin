import { Prisma, ProjectType } from "@/generated/prisma/client";
import { TSort } from "./common";

// Prisma Enums
export type TProjectType = ProjectType;

// Project with translations and categories
export type TProject = Prisma.ProjectGetPayload<{
  include: {
    translations: true;
    categories: {
      include: {
        category: {
          include: {
            translations: true;
          };
        };
      };
    };
  };
}>;

// Project category
export type TProjectCategory = Prisma.ProjectCategoryGetPayload<{
  include: {
    translations: true;
  };
}>;

// Project category with projects
export type TProjectCategoryWithProjects = Prisma.ProjectCategoryGetPayload<{
  include: {
    projects: {
      include: {
        project: true;
      };
    };
    translations: true;
  };
}>;

// Project category link
export type TProjectCategoryLink = Prisma.ProjectCategoryLinkGetPayload<{
  include: {
    category: {
      include: {
        translations: true;
      };
    };
  };
}>;

// Project category translation
export type TProjectCategoryTranslation =
  Prisma.ProjectCategoryTranslationGetPayload<object>;

// Project filters
export interface IProjectOptions {
  limit?: number;
  pageNumber?: number;
  category?: string;
  type?: TProjectType;
  priceRange?: string;
  areaRange?: string;
  search?: string;
  sort?: TSort<"price" | "title">;
}

// Project gallery item
export type TGalleryItem = {
  id: string;
  url: string;
  order: number;
  file?: File;
};
