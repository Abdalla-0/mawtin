"use client";

import ContactForm from "@/components/application/Contact/ContactForm";
import ContactInfo from "@/components/application/Contact/ContactInfo";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { THomePageSettings } from "@/types/settings";
import { useTranslations } from "next-intl";
type Props = {
  data: THomePageSettings["contact"];
};
const ContactUs = ({ data }: Props) => {
  const t = useTranslations("shared.contact");

  return (
    <section id="contact" className="section-margin">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-6 md:gap-10">
          <div className="flex-1 flex flex-col gap-6 md:gap-10">
            <SectionHeader
              tag="h2"
              title={data?.title || t("title")}
              highlight={t("highlight")}
              description={data?.description || t("description")}
              containerClassName="max-w-xl"
              className="mb-0"
            />
            {/* information  */}
            <ContactInfo />
          </div>
          {/* contact form  */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
