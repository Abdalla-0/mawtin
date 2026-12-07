import FadeInUp from "@/components/application/Animation/FadeInUp";
import HeroSection from "@/components/application/Sections/HeroSection";
import Testimonials from "@/components/application/Sections/Testimonials";
import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { getLocale, getTranslations } from "next-intl/server";
import ContactUs from "@/components/application/Sections/ContactUs";
import { getContactSettings } from "@/server/settings/homePage";
import { cn } from "@/lib/utils";
import Image from "next/image";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("about.title"),
    description: t("about.description"),
  };
}

const ABOUT_IMAGES = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
];

const AboutPage = async () => {
  const t = await getTranslations();
  const locale = await getLocale();
  const contact = await getContactSettings(locale);

  const sections = [
    {
      label: t("aboutPage.story.label"),
      title: t("aboutPage.story.title"),
      highlight: t("aboutPage.story.highlight"),
      description: t("aboutPage.story.description"),
      image: ABOUT_IMAGES[0],
    },
    {
      label: t("aboutPage.cards.vision.label"),
      title: t("aboutPage.cards.vision.title"),
      highlight: t("aboutPage.cards.vision.highlight"),
      description: t("aboutPage.cards.vision.description"),
      image: ABOUT_IMAGES[1],
      reverse: true,
    },
    {
      label: t("aboutPage.cards.goal.label"),
      title: t("aboutPage.cards.goal.title"),
      highlight: t("aboutPage.cards.goal.highlight"),
      description: t("aboutPage.cards.goal.description"),
      image: ABOUT_IMAGES[2],
    },
  ];
  return (
    <FadeInUp>
      <HeroSection>
        <div className="grid gap-6">
          <BreadcrumbComponent
            href={Routes.ROOT}
            pagePrev={t("shared.pages.home")}
            pageCurrent={t("shared.pages.about")}
          />
          <SectionHeader
            tag="h1"
            title={t("aboutPage.title")}
            highlight={t("aboutPage.highlight")}
          />
        </div>
      </HeroSection>
      <div className="container">
        {/* About Sections */}
        {sections.map((section, index) => (
          <section
            key={index}
            className="section-margin grid lg:grid-cols-2 items-center gap-6 lg:gap-10"
          >
            <div
              className={cn(
                "relative aspect-[1.35] overflow-hidden rounded-xl",
                section.reverse && "lg:order-2",
              )}
            >
              <Image
                src={section.image}
                alt={section.title}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className={cn(section.reverse && "lg:order-1")}>
              <p className="mb-2 font-semibold uppercase text-primary">
                {section.label}
              </p>

              <SectionHeader
                title={section.title}
                highlight={section.highlight}
                description={section.description}
                className="mb-0"
                titleClassName="flex flex-wrap gap-2"
                descriptionClassName="text-muted"
              />
            </div>
          </section>
        ))}
        <Testimonials />
        <ContactUs data={contact} />
      </div>
    </FadeInUp>
  );
};

export default AboutPage;
