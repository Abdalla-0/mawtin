import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
type Props = {
  title: string;
  tag?: "h1" | "h2" | "h3";
  highlight?: string;
  subtitle?: string;
  description?: string;
  action?: boolean;
  actionLink?: string;
  className?: string;
  containerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  descriptionClassName?: string;
};
const SectionHeader = ({
  title,
  tag = "h2",
  highlight,
  subtitle,
  description,
  action,
  actionLink,
  className,
  containerClassName,
  titleClassName,
  subtitleClassName,
  descriptionClassName,
}: Props) => {
  const t = useTranslations("shared.actions");
  const Heading = tag;
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 mb-8",
        className,
      )}
    >
      <div className={cn("grid gap-4", containerClassName)}>
        <div className="grid gap-2">
          <Heading
            className={cn(
              "text-[36px] md:text-[60px] leading-tight!",
              titleClassName,
            )}
          >
            {title}
            {highlight && (
              <>
                <br />
                <span className="text-primary font-[inherit]!">
                  {" "}
                  {highlight}
                </span>
              </>
            )}
          </Heading>
          {subtitle && (
            <p className={cn("text-2xl md:text-3xl h3", subtitleClassName)}>
              {subtitle}
            </p>
          )}
        </div>
        {description && (
          <p className={cn("text-lg", descriptionClassName)}>{description}</p>
        )}
      </div>
      {action && (
        <Button
          variant={"ghost"}
          className="w-fit text-xs md:text-lg hover:text-primary"
          asChild
        >
          <Link href={(actionLink as string) || Routes.PROJECTS}>
            {t("more")}
            <ArrowRight className="rtl:rotate-180" />
          </Link>
        </Button>
      )}
    </div>
  );
};

export default SectionHeader;
