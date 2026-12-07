import { routing } from "@/i18n/routing";
import prisma from "@/lib/prisma";
import { actionGetSingleProject } from "@/server/projects/get";
import ProjectForm from "../../../_components/ProjectForm";
import { actionGetProjectCategories } from "@/server/project-categories/get";
import { getTranslations } from "next-intl/server";

export async function generateStaticParams() {
  const products = await prisma.project.findMany({
    select: { slug: true },
  });

  return products.flatMap((project) =>
    routing.locales.map((locale) => ({
      locale,
      slug: project.slug,
    })),
  );
}

const UpdateProductPage = async ({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) => {
  // const t = useTranslations("forms");
  const { locale, slug } = await params;
  const project = await actionGetSingleProject(slug, locale);
  const { categories } = await actionGetProjectCategories(locale, {});
  const t = await getTranslations("admin.titles");

  if (!project) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-red-500">Product not found</h1>
        <p>The slug &quot;{slug}&quot; does not exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <h1 className="text-center">{t("updateProduct")}</h1>
      <ProjectForm
        type="update"
        project={project}
        categories={categories ?? []}
      />
    </div>
  );
};

export default UpdateProductPage;
