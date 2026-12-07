export const dynamic = "force-dynamic";
import FadeInUp from "@/components/application/Animation/FadeInUp";
import { actionGetProjects } from "@/server/projects/get";
import { getLocale, getTranslations } from "next-intl/server";
import { Ads, ContactUs, Hero, Statistics, Testimonials } from "./_components";
import { getHomeSettings } from "@/server/settings/homePage";
import WhyChooseUs from "./_components/WhyChooseUs";
import Projects from "./_components/Projects";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: {
      absolute: t("home.title"),
    },
    description: t("home.description"),
  };
}

export default async function Home() {
  const locale = await getLocale();

  const { projects } = await actionGetProjects(locale, {
    limit: 10,
    sort: { field: "createdAt", order: "asc" },
  });
  const home = await getHomeSettings(locale);

  return (
    <div>
      <FadeInUp>
        <Hero data={home.hero} />
      </FadeInUp>
      <FadeInUp>
        <Statistics data={home.features} />
      </FadeInUp>
      {projects && projects.length > 0 ? (
        <FadeInUp>
          <Projects projects={projects} />
        </FadeInUp>
      ) : null}

      <FadeInUp>
        <WhyChooseUs />
      </FadeInUp>

      <FadeInUp>
        <Testimonials />
      </FadeInUp>

      <FadeInUp>
        <Ads data={home.ads} showAds={home.controls.showAds} />
      </FadeInUp>

      <FadeInUp>
        <ContactUs data={home.contact} />
      </FadeInUp>
    </div>
  );
}
