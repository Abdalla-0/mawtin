import PaginationComponent from "@/components/shared/PaginationComponent";
import { IProjectOptions, TProject } from "@/types/project";
import { cn } from "@/lib/utils";
import { actionGetProjects } from "@/server/projects/get";
import { getLocale, getTranslations } from "next-intl/server";
import LottieHandler from "../Feedback/LottieHandler/LottieHandler";
import ProjectCard from "./ProjectCard";

type Props = {
  className?: string;
  options?: IProjectOptions;
  paination?: boolean;
  items?: TProject[];
};

const ProjectList = async ({
  className,
  options,
  paination = false,
  items,
}: Props) => {
  const locale = await getLocale();
  const { projects, totalPages } = await actionGetProjects(locale, options);
  const proecctsToRender = items ?? projects;

  const t = await getTranslations("projectsPage");
  return (
    <>
      <div
        className={cn(
          "grid gap-5",
          `sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`,
          className,
        )}
      >
        {proecctsToRender && proecctsToRender.length > 0 ? (
          proecctsToRender.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          <div className="text-center mt-0 col-span-full">
            <LottieHandler
              type="empty"
              title={t("noProducts")}
              titleClassName="text-base mb-1"
              actionText={t("goToShop")}
            />
          </div>
        )}
      </div>
      {paination && totalPages && totalPages > 1 && (
        <PaginationComponent
          totalPages={totalPages}
          pageNumber={options?.pageNumber || 1}
        />
      )}
    </>
  );
};

export default ProjectList;
