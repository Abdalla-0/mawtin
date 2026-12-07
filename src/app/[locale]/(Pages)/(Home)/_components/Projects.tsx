import ProjectGridList from "@/components/application/Project/ProjectGridList";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { TProject } from "@/types/project";
import { useTranslations } from "next-intl";

type Props = {
  projects: TProject[];
};
const Projects = ({ projects }: Props) => {
  const t = useTranslations("homePage.projects");
  return (
    <section className="mt-13">
      <div className="container">
        <SectionHeader
          title={t("title")}
          titleClassName="flex flex-wrap gap-2"
          highlight={t("highlight")}
          description={t("description")}
          descriptionClassName="sm:max-w-[70%]"
          action
        />
        <ProjectGridList items={projects} />
      </div>
    </section>
  );
};

export default Projects;
