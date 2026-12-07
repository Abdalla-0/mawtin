import Image from "next/image";
import AdsSrc from "@/assets/images/home/ads.png";
import AdsBG from "@/assets/images/home/ads-bg.svg";
import AdsBGMobile from "@/assets/images/home/ads-bg-mb.svg";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";
import { THomePageSettings } from "@/types/settings";
import SectionHeader from "@/components/shared/Text/SectionHeader";
type Props = {
  data: THomePageSettings["ads"];
  showAds?: boolean;
};
const Ads = ({ data, showAds }: Props) => {
  const t = useTranslations("homePage.ads");
  if (!showAds) return null;
  return (
    <section className="section-margin max-h-123 max-md:mb-50">
      <div className="container">
        <div className="relative isolate overflow-hidden">
          <Image
            src={data.image || AdsSrc}
            alt="Ads Image"
            fill
            className="object-cover -z-10"
          />
          <div className="relative z-10">
            <Image
              src={AdsBG}
              alt="Ads Background"
              width={1077}
              height={492}
              className="max-w-[70%] max-md:hidden"
            />
            <Image
              src={AdsBGMobile}
              alt="Ads Background"
              width={1077}
              height={492}
              className="md:hidden mt-50 max-h-93.75 origin-bottom-left max-md:object-cover"
            />
            <div className="absolute start-0 p-5 md:p-10 top-1/2 -translate-y-1/2">
              <SectionHeader
                title={data.title || t("title")}
                titleClassName="text-white text-[32px]! xl:text-[50px]!"
                highlight={t("highlight")}
                description={data.description || t("description")}
                descriptionClassName="text-white max-w-[70%] xl:max-w-175 text-[16px]! xl:text-[20px]!"
              />
              <Button size="lg" asChild className="min-w-60">
                <Link href={data.link || Routes.PROJECTS}>
                  {data.buttonText || t("action")}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ads;
