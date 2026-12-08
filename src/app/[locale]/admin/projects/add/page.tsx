import { actionGetProjectCategories } from "@/server/project-categories/get";
import ProjectForm from "../../_components/ProjectForm";
import { getLocale, getTranslations } from "next-intl/server";

const AddProductPage = async () => {
  const locale = await getLocale();
  const { categories } = await actionGetProjectCategories(locale, {});
  const t = await getTranslations("admin.titles");
  return (
    <div className="space-y-5">
      <h1 className="text-center">{t("addProject")}</h1>
      <ProjectForm type="add" categories={categories ?? []} />
    </div>
  );
};

export default AddProductPage;
