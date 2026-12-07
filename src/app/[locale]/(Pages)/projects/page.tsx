import FadeInUp from "@/components/application/Animation/FadeInUp";
import ProjectList from "@/components/application/Project/ProjectList";
import ProjectsFilters from "./_components/ProjectsFilters";
import HeroSection from "@/components/application/Sections/HeroSection";
import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import ProductListSkeleton from "@/components/application/Feedback/Skeleton/ProductListSkeleton";
import { Routes } from "@/constants/enums";
import { actionGetProjectCategories } from "@/server/project-categories/get";
import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("projects.title"),
    description: t("projects.description"),
  };
}

type Props = {
  searchParams: Promise<{
    category?: string;
    search?: string;
    pageNumber?: string;
  }>;
};

const ProjectsPage = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const { category, search, pageNumber } = params;

  const locale = await getLocale();

  // Data
  const { categories } = await actionGetProjectCategories(locale, {
    pageSize: 100,
  });

  const options = {
    category,
    search,
    limit: 3,
    pageNumber: Math.max(1, Number(pageNumber) || 1),
  };

  // Translations
  const t = await getTranslations("projectsPage");
  const tShared = await getTranslations("shared");

  return (
    <>
      {/* Hero */}
      <HeroSection>
        <div className="grid gap-6">
          <BreadcrumbComponent
            href={Routes.ROOT}
            pagePrev={tShared("pages.home")}
            pageCurrent={tShared("pages.projects")}
          />

          <SectionHeader
            tag="h1"
            title={t("title")}
            highlight={t("highlight")}
            description={t("description")}
            descriptionClassName="md:max-w-9/12"
          />
        </div>
      </HeroSection>

      {/* Projects */}
      <FadeInUp>
        <section className="section-margin">
          <div className="container space-y-8">
            {/* Filters */}
            <ProjectsFilters
              categories={categories}
              activeCategory={category || ""}
              search={search || ""}
            />

            {/* Projects Grid */}
            <Suspense
              key={JSON.stringify(params)}
              fallback={
                <ProductListSkeleton
                  itemsCount={3}
                  className="grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                />
              }
            >
              <ProjectList
                className="grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                options={options}
                paination
              />
            </Suspense>
          </div>
        </section>
      </FadeInUp>
    </>
  );
};

export default ProjectsPage;
