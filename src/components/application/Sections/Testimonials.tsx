"use client";

import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

const TESTIMONIAL_IMAGES = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
];

type TTestimonial = {
  name: string;
  role: string;
  say: string;
};

const Testimonials = ({ titleClassName }: { titleClassName?: string }) => {
  const t = useTranslations("shared.testimonials");
  const [active, setActive] = useState(0);

  const reviews = t.raw("cards") as TTestimonial[];

  const total = reviews.length;
  const review = reviews[active];
  const image = TESTIMONIAL_IMAGES[active % TESTIMONIAL_IMAGES.length];

  const handlePrev = () => setActive((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActive((prev) => (prev + 1) % total);

  return (
    <section className="section-margin">
      <div className="container">
        <SectionHeader
          className="mb-10"
          title={t("title")}
          titleClassName={titleClassName}
          highlight={t("helights")}
          description={t("description")}
          descriptionClassName="max-w-146"
        />

        <div className="flex flex-col lg:flex-row lg:items-end gap-10 xl:gap-20">
          <div className="relative flex-1">
            <div className="flex justify-end gap-3.5 max-lg:mb-3 lg:absolute lg:-top-13 lg:end-1.75">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Previous"
                onClick={handlePrev}
                className="text-muted hover:text-primary dark:text-foreground/40"
              >
                <ChevronLeft
                  className="size-10 rtl:rotate-180"
                  strokeWidth={1}
                />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                aria-label="Next"
                onClick={handleNext}
                className="text-muted hover:text-primary dark:text-foreground/40"
              >
                <ChevronRight
                  className="size-10 rtl:rotate-180"
                  strokeWidth={1}
                />
              </Button>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-10 bg-card p-6 md:p-13 min-h-58.75 rounded-2xl shadow-2xl">
              <div>
                <motion.div
                  key={active}
                  className="flex-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3>{review.name}</h3>
                  <p className="line-clamp-1 text-xs">{review.role}</p>
                  <p className="mt-7 line-clamp-4 text-sm italic">
                    {review.say}
                  </p>
                </motion.div>
              </div>

              <svg
                width="166"
                height="150"
                viewBox="0 0 166 150"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_1130_11188)">
                  <path
                    d="M1.86565 105.593C1.95479 107.828 2.1509 110.081 2.45398 112.351C4.43288 127.477 13.1508 140.796 27.7519 146.249C29.0533 146.732 30.3904 147.143 31.7632 147.483C34.8296 148.252 38.003 148.627 41.1764 148.627C62.6947 148.627 80.1305 131.142 80.1305 109.562C80.1305 89.6455 65.262 73.197 46.0256 70.8013C46.0256 70.8013 49.3416 35.4907 64.7271 8.69049L45.3659 1.9502C41.5864 6.93838 38.0743 12.1589 34.6513 17.3974C27.1101 28.9828 20.1393 40.9974 14.3096 53.5304C6.6079 69.9967 1.08122 87.3927 1.86565 105.593Z"
                    strokeWidth="2.125"
                    strokeMiterlimit="10"
                    stroke="#1A1A1A"
                  />
                  <path
                    d="M86.0409 105.593C86.1301 107.828 86.3262 110.081 86.6293 112.351C88.6082 127.477 97.3261 140.796 111.927 146.249C113.229 146.732 114.566 147.143 115.938 147.483C119.005 148.252 122.178 148.627 125.352 148.627C146.87 148.627 164.306 131.142 164.306 109.562C164.306 89.6455 149.437 73.197 130.201 70.8013C130.201 70.8013 133.517 35.4907 148.902 8.69049L129.541 1.9502C125.762 6.93838 122.25 12.1589 118.827 17.3974C111.285 28.9828 104.315 40.9974 98.4849 53.5304C90.7832 69.9967 85.2565 87.3927 86.0409 105.593Z"
                    strokeWidth="2.125"
                    strokeMiterlimit="10"
                    stroke="#1A1A1A"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_1130_11188">
                    <rect width="166" height="150" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>

          <div className="max-lg:order-first relative h-60 lg:h-67.5 lg:w-[36.5%] overflow-hidden rounded-2xl [clip-path:polygon(109px_0,100%_0,100%_100%,0_100%,0_63px)] rtl:[clip-path:polygon(0_0,calc(100%-109px)_0,100%_63px,100%_100%,0_100%)]">
            <Image
              src={image}
              alt="Testimonials Image"
              fill
              sizes="(min-width: 1024px) 36vw, 100vw"
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
