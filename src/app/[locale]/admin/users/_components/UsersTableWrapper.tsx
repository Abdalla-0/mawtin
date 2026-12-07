"use client";

import { DataTable } from "@/components/shared/DataTable/DataTable";
import { TAdminUser } from "@/types/user";
import { useState } from "react";
import { GetColumns } from "./columns";
import { SortOption } from "@/types/common";

interface Props {
  data: TAdminUser[];
  rowCount: number;
  pageNumber: number;
  sortOptions: SortOption[];
}

export default function UsersTableWrapper({
  data,
  rowCount,
  pageNumber,
  sortOptions,
}: Props) {
  const [rowSelection, setRowSelection] = useState({});

  return (
    <>
      <DataTable
        columns={() => GetColumns({ enableSelection: false })}
        translationKey="users"
        data={data}
        rowCount={rowCount}
        pageNumber={pageNumber}
        sortOptions={sortOptions}
        rowSelection={rowSelection}
        setRowSelection={setRowSelection}
        getRowId={(row) => row.id}
      />
    </>
  );
}
