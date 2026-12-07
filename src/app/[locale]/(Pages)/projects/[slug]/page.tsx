import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import HeroSection from "@/components/application/Sections/HeroSection";
import { Routes } from "@/constants/enums";
import {
  actionGetProjectMetadata,
  actionGetProjects,
  actionGetSingleProject,
} from "@/server/projects/get";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import ProjectList from "@/components/application/Project/ProjectList";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import ProductDetails from "./_components/ProductDetails";
import Map from "@/components/application/Contact/Map";

type Props = { params: Promise<{ slug: string; locale: string }> };

// meta data
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const { data } = await actionGetProjectMetadata(slug, locale);

  return {
    title: data?.title || "Project Not Found",
    description: data?.description?.slice(0, 160) || "",

    openGraph: {
      images: data?.mainImage
        ? [
            {
              url: data.mainImage,
              width: 1200,
              height: 630,
              alt: data?.title || "Project Not Found",
            },
          ]
        : [],
    },
  };
}

// main
const ProjectPage = async ({ params }: Props) => {
  const { slug, locale } = await params;
  const project = await actionGetSingleProject(slug, locale);

  if (!project) return notFound();

  const t = await getTranslations();
  const title = project.translations[0].title;

  const { projects } = await actionGetProjects(locale, {
    limit: 4,
    category: project.categories[0]?.category.slug,
  });

  if (!projects || projects.length === 0) return notFound();

  const relatedProjects = projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      {/* Hero */}
      <HeroSection imageSrc={project.image}>
        <div className="grid gap-6">
          <BreadcrumbComponent
            href={Routes.ROOT}
            pagePrev={t("shared.pages.home")}
            pageCurrent={title}
          />
          <SectionHeader tag="h1" title={title} />
        </div>
      </HeroSection>

      {/* Project Details */}
      <section className="section-margin">
        <ProductDetails project={project} />
        {/* Location */}
        <Map
          location={project.location}
          description={project.translations[0].description}
        />
        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="section-margin space-y-6">
            <div className="container">
              <SectionHeader
                tag="h2"
                title={t("productPage.related")}
                titleClassName="text-3xl md:text-4xl mb-6"
                className="mb-0"
              />

              <ProjectList
                items={relatedProjects}
                className="grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
              />
            </div>
          </section>
        )}
      </section>
    </>
  );
};

export default ProjectPage;
