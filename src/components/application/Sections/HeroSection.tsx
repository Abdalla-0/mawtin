import Image from "next/image";
import HeroImg from "@/assets/images/shared/hero.png";
import { cn } from "@/lib/utils";
type Props = {
  imageSrc?: string;
  className?: string;
  children: React.ReactNode;
};

const HeroSection = ({ imageSrc, className, children }: Props) => {
  return (
    <section
      className={cn(
        "-mt-28 relative bg-linear-to-r from-[#0E1B1B] from-0% via-[#0E1B1B]/25 via-36% to-transparent to-100% rtl:bg-linear-to-l pt-34 pb-10 md:pb-20 md:pt-40.5 text-accent",
        className,
      )}
    >
      <Image
        src={imageSrc || HeroImg}
        alt="Hero Image"
        fill
        className="object-cover -z-10"
      />
      <div className="container">{children}</div>
    </section>
  );
};

export default HeroSection;
