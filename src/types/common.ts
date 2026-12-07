export type TServerActionResponse<T = never> =
  | {
      success: true;
      message: string;
      data?: T;
    }
  | {
      success: false;
      message: string;
    };

export type TSort<TField extends string = string> = {
  field: TField | "createdAt";
  order: "asc" | "desc";
};

export type SortOption<TField extends string = string> = TSort<TField> & {
  label?: string;
};


export interface PaginationParams {
  pageNumber?: number | string;
  limit?: number | string;
  search?: string;
}

export type TTranslator = ReturnType<
  typeof import("next-intl").useTranslations
>;
