"use client";

import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { TProject } from "@/types/project";
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Building,
  Images,
  MapPin,
  Ruler,
  Tag,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SwiperComponent } from "@/components/shared/SwiperComponent";
import { useCurrency } from "@/components/shared/providers/CurrencyProvider";

type Props = {
  project: TProject;
  className?: string;
};

const ProjectCard = ({ project, className }: Props) => {
  const t = useTranslations("shared.projectCard");
  const [open, setOpen] = useState(false);

  const title = project.translations[0]?.title;
  const isForSale = project.listingType === "SALE";
  const categoryLabel =
    project.categories[0]?.category?.translations?.[0]?.title ||
    project.categories[0]?.category?.name ||
    "";

  const images = [
    project.image,
    ...(project.gallery ?? []).filter((image) => image !== project.image),
  ];

  const formatCurrency = useCurrency();

  const propertyDetails = [
    {
      value: project.area,
      icon: Ruler,
      label: "sqFt",
    },
    {
      value: project.bedrooms,
      icon: BedDouble,
      label: "beds",
    },
    {
      value: project.bathrooms,
      icon: Bath,
      label: "baths",
    },
  ];

  const footerItems = [
    {
      icon: Building,
      label: categoryLabel,
    },
    {
      icon: Tag,
      label: t(isForSale ? "sale" : "rent"),
    },
  ];

  return (
    <>
      <div
        className={cn(
          "group overflow-hidden rounded-lg bg-card transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-2xl",
          className,
        )}
      >
        {/* Image */}
        <Link
          href={`${Routes.PROJECTS}/${project.slug}`}
          className="block relative aspect-12/10 overflow-hidden bg-muted"
        >
          <Image
            src={project.image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Content */}
        <div className="space-y-2 p-5 pb-3">
          <div className="space-y-2">
            <h3 className="line-clamp-1 transition-colors group-hover:text-primary">
              {title}
            </h3>

            <div className="flex items-center gap-1.5 text-sm">
              <MapPin className="size-4 shrink-0 text-primary" />
              <div className="line-clamp-1">{project.location}</div>
            </div>
          </div>

          {/* Property Details */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            {propertyDetails.map(
              ({ value, icon: Icon, label }) =>
                value != null && (
                  <div key={label} className="flex items-center gap-1.5">
                    <Icon className="size-4 text-primary" />
                    <span>
                      {value} {t(label)}
                    </span>
                  </div>
                ),
            )}
          </div>

          {/* Price */}
          <div className="flex items-center justify-between gap-3 border-t border-border/50 pt-3">
            <p className="text-xl font-bold text-primary">
              {formatCurrency(project.price)}
              {!isForSale && (
                <span className="ms-1 text-xs font-normal text-muted-foreground">
                  / {t("month")}
                </span>
              )}
            </p>

            <Link
              href={`${Routes.PROJECTS}/${project.slug}`}
              className="hidden xl:flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
            >
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* Card Footer */}
        <div className="grid grid-cols-3">
          {footerItems.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="element-center gap-2 shadow-sm text-xs px-5 py-3.5"
            >
              <Icon size={16} className="text-primary" />
              {label}
            </div>
          ))}

          {/* Gallery Button */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            disabled={images.length === 0}
            className="element-center gap-2 shadow-sm text-xs px-5 py-3.5 transition-colors hover:bg-primary/10 hover:text-primary disabled:opacity-50"
          >
            <Images size={16} className="text-primary" />
            {t("images")}
          </button>
        </div>
      </div>

      {/* Project Gallery */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="min-w-9/12 p-4 sm:p-6">
          <SwiperComponent
            headerClass="mt-6 mb-4"
            autoplay={false}
            showNav
            header={
              <DialogTitle className="text-base font-semibold">
                {title}
              </DialogTitle>
            }
          >
            {images.map((image, index) => (
              <div
                key={image}
                className="relative aspect-video overflow-hidden rounded-lg bg-muted"
              >
                <Image
                  src={image}
                  alt={`${title} - ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover"
                />
              </div>
            ))}
          </SwiperComponent>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ProjectCard;
