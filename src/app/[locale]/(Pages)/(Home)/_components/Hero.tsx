import HeroSection from "@/components/application/Sections/HeroSection";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { THomePageSettings } from "@/types/settings";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
type Props = {
  data: THomePageSettings["hero"];
};

const Hero = ({ data }: Props) => {
  const t = useTranslations("homePage.hero");

  return (
    <HeroSection imageSrc={data.image}>
      <div className="text-accent">
        <div className="flex items-center gap-3 text-xs font-semibold tracking-[3.6px] uppercase mb-2">
          <span>{t("overline.first")}</span> /{" "}
          <span>{t("overline.second")}</span>
        </div>
        <SectionHeader
          className="mb-6"
          title={data.title || t("title")}
          tag="h1"
          titleClassName="text-accent"
          highlight={t("highlight")}
          description={data.description || t("description")}
          descriptionClassName="text-accent/80 max-w-100"
        />
        <Button asChild size="lg" className="w-fit">
          <Link href={Routes.PROJECTS}>
            {data.button1Text || t("btn-explore")}
            <ArrowRight className="rtl:rotate-180 size-4.5" />
          </Link>
        </Button>
      </div>
    </HeroSection>
  );
};

export default Hero;
