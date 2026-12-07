import MapImg from "@/assets/images/shared/map.png";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

type Props = {
  location?: string;
  address?: string;
  description?: string;
};
const Map = ({ location, description }: Props) => {
  const t = useTranslations();
  return (
    <section className="section-margin bg-primary/10 py-8 lg:p-10">
      <div className="container">
        <div className="flex flex-col lg:flex-row flex-1 items-center gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin
                className="text-primary shrink-0"
                size={40}
                strokeWidth={0.5}
              />
              <h2 className="text-xl">
                {location || t("contactPage.location")}
              </h2>
            </div>
            <p className="text-muted mb-6">
              {description || t("contactPage.description")}
            </p>
            <Button
              variant={"outline"}
              size={"lg"}
              asChild
              className="px-10 py-4 rounded-lg"
            >
              <Link href={"#"} target="_blank">
                <MapPin className="text-primary" size={16} />
                {t("contactPage.action")}
              </Link>
            </Button>
          </div>
          <Image
            src={MapImg}
            alt="Map"
            width={1920}
            height={400}
            className="max-lg:order-first lg:w-[70%] max-h-100 object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Map;
