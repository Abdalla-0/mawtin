import { getTranslations } from "next-intl/server";
import ProjectCategoryForm from "../../_components/ProjectCategoryForm";

const AddCategoryPage = async () => {
  const t = await getTranslations("admin.titles");
  return (
    <div className="space-y-5">
      <h1 className="text-center">{t("addCategory")}</h1>
      <ProjectCategoryForm type="add" />
    </div>
  );
};

export default AddCategoryPage;
