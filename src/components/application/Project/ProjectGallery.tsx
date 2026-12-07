"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SwiperComponent } from "@/components/shared/SwiperComponent";
import type { CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type Props = {
  images: string[];
  productName: string;
};

const ProjectGallery = ({ images, productName }: Props) => {
  const [mainApi, setMainApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!mainApi) return;

    const onSelect = () => {
      setSelectedIndex(mainApi.selectedScrollSnap());
    };

    onSelect();
    mainApi.on("select", onSelect);

    return () => {
      mainApi.off("select", onSelect);
    };
  }, [mainApi]);

  const handleThumbnailClick = (index: number) => {
    mainApi?.scrollTo(index);
  };

  if (!images.length) return null;

  if (images.length === 1) {
    return (
      <div className="relative w-full h-full min-h-75 md:min-h-100 xl:min-h-120 overflow-hidden rounded-lg bg-muted">
        <Image
          src={images[0]}
          alt={productName}
          fill
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Main Image */}
      <SwiperComponent
        setApi={setMainApi}
        showNav={false}
        autoplay={false}
        swiperClass="h-full"
      >
        {images.map((image, index) => (
          <div
            key={image + index}
            className="relative w-full h-full min-h-75 md:min-h-100 xl:min-h-120 overflow-hidden rounded-lg bg-muted"
          >
            <Image
              src={image}
              alt={`${productName} ${index + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover"
            />
          </div>
        ))}
      </SwiperComponent>

      {/* Thumbnails */}
      <SwiperComponent
        showNav={false}
        autoplay={false}
        swiperClass="w-full"
        swiperItemClass="basis-1/3 sm:basis-1/4 xl:basis-1/5"
      >
        {images.map((image, index) => (
          <button
            key={image + index}
            type="button"
            onClick={() => handleThumbnailClick(index)}
            className={cn(
              "relative aspect-5/4 w-full overflow-hidden rounded-md border-2 transition-colors",
              selectedIndex === index
                ? "border-primary"
                : "border-transparent hover:border-primary/40",
            )}
          >
            <Image
              src={image}
              alt={`${productName} thumbnail ${index + 1}`}
              fill
              sizes="120px"
              className="object-cover"
            />
          </button>
        ))}
      </SwiperComponent>
    </div>
  );
};

export default ProjectGallery;
