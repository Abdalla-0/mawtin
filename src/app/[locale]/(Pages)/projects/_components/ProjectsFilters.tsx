"use client";

import { SEARCH_DELAY } from "@/constants/variables";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { TProjectCategory } from "@/types/project";
import { Search, Building2, House, Briefcase } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, useTransition } from "react";

type Props = {
  categories: TProjectCategory[];
  activeCategory: string;
  search: string;
};

const ProjectsFilters = ({ categories, activeCategory, search }: Props) => {
  const t = useTranslations("projectsPage");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [text, setText] = useState(search);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setText(search);
  }, [search]);

  const updateParams = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());

      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }

      params.delete("pageNumber");

      startTransition(() => {
        const query = params.toString();

        router.replace(`${pathname}${query ? `?${query}` : ""}`, {
          scroll: false,
        });
      });
    },
    [searchParams, pathname, router],
  );

  useEffect(() => {
    if (text === search) return;

    const delay = setTimeout(() => {
      updateParams("search", text.trim());
    }, SEARCH_DELAY);

    return () => clearTimeout(delay);
  }, [text, search, updateParams]);

  const filters = [
    {
      slug: "",
      title: t("filters.all"),
      icon: Building2,
    },
    ...categories.map((category) => ({
      slug: category.slug,
      title: category.translations[0]?.title || category.slug,
      icon:
        category.slug === "residential"
          ? House
          : category.slug === "commercial"
            ? Building2
            : Briefcase,
    })),
  ];

  return (
    <div
      className={cn(
        "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between",
        isPending && "opacity-70",
      )}
    >
      {/* Categories */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {filters.map(({ slug, title, icon: Icon }) => {
          const isActive = activeCategory === slug;

          return (
            <button
              key={slug || "all"}
              type="button"
              onClick={() => updateParams("category", slug)}
              className={cn(
                "flex shrink-0 items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm transition-colors",
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-transparent bg-card text-muted-foreground hover:border-border hover:text-foreground",
              )}
            >
              {slug && <Icon size={15} className="text-primary"/>}
              {title}
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative w-full lg:max-w-80 xl:max-w-96">
        <Search
          size={17}
          className="absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />

        <input
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t("filters.search")}
          className="h-11 w-full rounded-lg border border-border bg-card ps-10 pe-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
        />
      </div>
    </div>
  );
};

export default ProjectsFilters;
