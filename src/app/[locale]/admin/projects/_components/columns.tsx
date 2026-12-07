"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { TProject } from "@/types/project";
import { formatCurrency } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

type Props = {
  onDelete: (row: TProject) => void;
};
export const GetColumns = ({ onDelete }: Props): ColumnDef<TProject>[] => {
  const t = useTranslations();

  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => {
        return <span>{row.index + 1}</span>;
      },
    },
    {
      accessorKey: "image",
      header: t("tables.products.columns.image"),
      cell: ({ row }) => {
        return (
          <div className="relative size-15 rounded-full overflow-hidden border border-muted">
            <Image src={row.original?.image || ""} fill alt="Product Image" />
          </div>
        );
      },
    },
    {
      accessorKey: "title",
      header: t("tables.products.columns.title"),
      cell: ({ row }) => {
        const title = row.original?.translations[0]?.title;
        return <span>{title}</span>;
      },
    },
    {
      accessorKey: "price",
      header: t("tables.products.columns.price"),
      cell: ({ row }) => {
        return <span>{formatCurrency(row.original.price)}</span>;
      },
    },
    {
      accessorKey: "actions",
      header: t("tables.products.columns.actions"),
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button asChild size={"icon-sm"} variant={"outline"}>
            <Link href={`${Routes.ADMIN_PROJECTS_UPDATE}/${row.original.slug}`}>
              <Edit />
            </Link>
          </Button>
          {
            <Button
              size={"icon-sm"}
              variant={"destructive"}
              onClick={() => onDelete(row.original)}
            >
              <Trash2 />
            </Button>
          }
        </div>
      ),
    },
  ];
};
