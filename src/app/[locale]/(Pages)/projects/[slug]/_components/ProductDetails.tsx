"use client";

import ProjectGallery from "@/components/application/Project/ProjectGallery";
import { TProject } from "@/types/project";
import { BadgeCheck, Bath, BedDouble, CarFront, Ruler } from "lucide-react";
import { useTranslations } from "next-intl";

type Props = {
  project: TProject;
};

const ProductDetails = ({ project }: Props) => {
  const t = useTranslations("shared.projectProps");

  const galleryImages = [project.image, ...(project.gallery ?? [])].filter(
    Boolean,
  ) as string[];

  const propertyDetails = [
    {
      icon: BedDouble,
      label: t("bedrooms"),
      value: project.bedrooms,
    },
    {
      icon: Bath,
      label: t("bathrooms"),
      value: project.bathrooms,
    },
    {
      icon: Ruler,
      label: t("area"),
      value: project.area,
    },
    {
      icon: CarFront,
      label: t("parking"),
      value: project.parking,
    },
  ];

  return (
    <div className="container space-y-14">
      {/* Project Overview */}
      <section className="grid lg:grid-cols-5 gap-8">
        {/* Gallery */}
        <div className="col-span-1 lg:col-span-3 min-w-0">
          <ProjectGallery
            images={galleryImages}
            productName={project.translations[0]?.title || "Project"}
          />
        </div>

        {/* Project Information */}
        <div className="col-span-1 lg:col-span-2 space-y-7">
          {/* About */}
          <div className="space-y-3">
            <h2 className="text-2xl">{t("aboutProject")}</h2>

            <p className="text-sm leading-7 text-muted-foreground">
              {project.translations[0]?.longDescription ||
                project.translations[0]?.description}
            </p>
          </div>

          {/* Property Details */}
          <div className="space-y-4">
            <h2 className="text-2xl">{t("propertyDetails")}</h2>

            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              {propertyDetails.map(
                ({ icon: Icon, label, value }) =>
                  value != null && (
                    <div
                      key={label}
                      className="flex items-center gap-2 text-sm"
                    >
                      <Icon
                        className="size-8 shrink-0 text-primary"
                        strokeWidth={0.5}
                      />

                      <span className="text-muted-foreground">
                        {value} {label}
                      </span>
                    </div>
                  ),
              )}
            </div>
          </div>

          {/* Features */}
          {project.features.length > 0 && (
            <div className="space-y-4 border-t border-border pt-5">
              <h2 className="text-2xl">{t("features")}</h2>

              <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                {project.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 text-sm"
                  >
                    <BadgeCheck
                      className="size-8 shrink-0 text-primary"
                      strokeWidth={0.5}
                    />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
