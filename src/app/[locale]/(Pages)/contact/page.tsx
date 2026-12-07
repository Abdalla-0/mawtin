import FadeInUp from "@/components/application/Animation/FadeInUp";
import Map from "@/components/application/Contact/Map";
import ContactUs from "@/components/application/Sections/ContactUs";
import HeroSection from "@/components/application/Sections/HeroSection";
import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { getContactSettings } from "@/server/settings/homePage";
import { getLocale, getTranslations } from "next-intl/server";
// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("contact.title"),
    description: t("contact.description"),
  };
}

const ContactUsPage = async () => {
  const t = await getTranslations();
  const locale = await getLocale();
  const contact = await getContactSettings(locale);
  return (
    <FadeInUp>
      <HeroSection>
        <div className="grid gap-6">
          <BreadcrumbComponent
            href={Routes.ROOT}
            pagePrev={t("shared.pages.home")}
            pageCurrent={t("shared.pages.contact")}
          />
          <SectionHeader
            tag="h1"
            title={t("contactPage.title")}
            highlight={t("contactPage.highlight")}
          />
        </div>
      </HeroSection>
      {/* map  */}
      <Map
        location={t("contactPage.location")}
        address={t("contactPage.address")}
        description={t("contactPage.description")}
      />

      {/* form  */}
      <ContactUs data={contact} />
    </FadeInUp>
  );
};

export default ContactUsPage;
