import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { SortOption, TSort } from "@/types/common";
import { actionGetProjects } from "@/server/projects/get";
import { PlusCircle } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import ProjectsTableWrapper from "./_components/ProjectsTableWrapper";

type Props = {
  searchParams: Promise<{
    limit?: number;
    pageNumber?: number;
    search?: string;
    sortField?: string;
    sortOrder?: string;
  }>;
};

const AdminProductsPage = async ({ searchParams }: Props) => {
  // extract params
  const { pageNumber, search, sortField, sortOrder } = await searchParams;
  // get data from params
  const currentPage = Number(pageNumber) || 1;
  const currentSearch = search || "";

  const sortOption: TSort<"price" | "title"> = {
    field:
      sortField === "price" || sortField === "title" ? sortField : "createdAt",
    order: sortOrder === "asc" ? "asc" : "desc",
  };
  const locale = await getLocale();

  // get projects list
  const { projects, totalCount } = await actionGetProjects(locale, {
    pageNumber: currentPage,
    search: currentSearch,
    sort: sortOption,
  });
  const t = await getTranslations();

  const sortOptions: SortOption[] = [
    {
      label: t("tables.products.sort.newest"),
      field: "createdAt",
      order: "desc",
    },
    {
      label: t("tables.products.sort.oldest"),
      field: "createdAt",
      order: "asc",
    },
    {
      label: t("tables.products.sort.priceHighToLow"),
      field: "price",
      order: "desc",
    },
    {
      label: t("tables.products.sort.priceLowToHigh"),
      field: "price",
      order: "asc",
    },
  ];

  return (
    <div className="space-y-5">
      <Button asChild>
        <Link href={Routes.ADMIN_PROJECTS_ADD}>
          {t("admin.actions.addProduct")} <PlusCircle />
        </Link>
      </Button>
      <ProjectsTableWrapper
        data={projects || []}
        rowCount={totalCount || 0}
        pageNumber={currentPage}
        sortOptions={sortOptions}
      />
    </div>
  );
};

export default AdminProductsPage;
