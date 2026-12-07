import PaginationComponent from "@/components/shared/PaginationComponent";
import { TProject } from "@/types/project";
import { cn } from "@/lib/utils";
import ProjectCard from "./ProjectCard";

type Props = {
  items: TProject[];
  className?: string;
  pagination?: {
    totalPages: number;
    currentPage: number;
    route: string;
  };
};

const ProjectGridList = ({ items, className, pagination }: Props) => {
  return (
    <div className="space-y-10">
      {items.length > 0 && (
        <div
          className={cn(
            "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6",
            className,
          )}
        >
          {items.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

      {pagination && pagination.totalPages > 1 && (
        <PaginationComponent
          totalPages={pagination.totalPages}
          pageNumber={pagination.currentPage}
        />
      )}
    </div>
  );
};

export default ProjectGridList;
