import SectionHeader from "@/components/shared/Text/SectionHeader";
import { THomePageSettings } from "@/types/settings";
import { Building2, House, Key, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
type Props = {
  data: THomePageSettings["features"];
};

const Statistics = ({ data }: Props) => {
  const t = useTranslations("homePage.statistics");
  const featuresData = [
    {
      id: 1,
      icon: <Building2 size={80} className="text-primary" strokeWidth={0.5} />,
      number: "12+",
      tKey: "card-1",
    },
    {
      id: 2,
      icon: <House size={80} className="text-primary" strokeWidth={0.5} />,
      number: "5K+",
      tKey: "card-2",
    },
    {
      id: 3,
      icon: <Key size={80} className="text-primary" strokeWidth={0.5} />,
      number: "130+",
      tKey: "card-3",
    },
    {
      id: 4,
      icon: (
        <MapPin size={80} className="text-primary -ms-2.5" strokeWidth={0.5} />
      ),
      number: "8",
      tKey: "card-4",
    },
  ];
  return (
    <section className="relative z-1">
      <div className="container">
        <div className="-mt-6 bg-card p-6 md:pb-8 rounded-3xl shadow-brand xl:px-10">
          <div className="flex flex-col lg:flex-row justify-between xl:items-center gap-6 md:gap-10">
            <SectionHeader
              className="mb-0"
              title={t("title")}
              titleClassName="md:text-[55px]"
              highlight={t("highlight")}
              description={t("description")}
              descriptionClassName="lg:max-w-100 xl:max-w-125"
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-10">
              {featuresData.map((item, index) => {
                const card = data.cards?.[index];
                return (
                  <div key={item.id} className="grid gap-2 h-fit">
                    {item.icon}
                    <b className="text-[40px]">{item.number}</b>
                    <div className="flex flex-col">
                      <h3 className="text-base ">
                        {card?.title || t(`${item.tKey}.title`)}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Statistics;
