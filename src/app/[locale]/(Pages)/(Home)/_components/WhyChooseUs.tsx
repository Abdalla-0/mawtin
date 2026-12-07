"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { SwiperComponent } from "@/components/shared/SwiperComponent";
import type { CarouselApi } from "@/components/ui/carousel";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { cn } from "@/lib/utils";

type TWhyChooseItem = {
  title: string;
  description: string;
};

const WHY_CHOOSE_IMAGES = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
];

const WhyChooseUs = () => {
  const t = useTranslations("homePage.whyChooseUs");
  const [api, setApi] = useState<CarouselApi>();
  const [activeIndex, setActiveIndex] = useState(0);

  const items = t.raw("items") as TWhyChooseItem[];

  useEffect(() => {
    if (!api) return;

    const handleSelect = () => {
      setActiveIndex(api.selectedScrollSnap());
    };

    handleSelect();
    api.on("select", handleSelect);

    return () => {
      api.off("select", handleSelect);
    };
  }, [api]);

  return (
    <section className="section-margin bg-primary-dark text-background dark:text-foreground py-16 md:py-20">
      <div className="container">
        <SectionHeader
          title={t("title")}
          highlight={t("highlight")}
          description={t("description")}
          className="mb-10 max-w-xl"
        />
        {/* Content */}
        <div className="grid items-center lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Timeline */}
          <div className="col-span-2 relative flex flex-col">
            <div className="absolute bottom-3 start-1.75 top-3 w-0.5 bg-primary/70" />

            {items.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => api?.scrollTo(index)}
                className="relative flex w-full gap-4 pb-6 text-start last:pb-0"
              >
                <span
                  className={cn(
                    "relative z-10 mt-1.5 size-4 shrink-0 rounded-full border-2 border-primary bg-background transition-colors",
                    activeIndex === index && "bg-primary",
                  )}
                />

                <span className="flex flex-col gap-1">
                  <span className="text-base font-semibold md:text-lg">
                    {index + 1}. {item.title}
                  </span>

                  {activeIndex === index && (
                    <span className="text-sm leading-relaxed text-background/75 dark:text-foreground/40 md:text-base">
                      {item.description}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>

          {/* Images */}
          <div className="col-span-3 max-lg:order-first min-w-0">
            <SwiperComponent
              setApi={setApi}
              swiperClass="w-full"
              swiperItemClass="basis-full"
              showNav={false}
              showArrows={false}
            >
              {WHY_CHOOSE_IMAGES.map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-[1.35] overflow-hidden rounded-2xl"
                >
                  <Image
                    src={image}
                    alt={items[index]?.title || ""}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </SwiperComponent>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
