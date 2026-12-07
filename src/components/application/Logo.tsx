import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";

type Props = {
  url?: string;
  className?: string;
  variant?: "light" | "dark";
};
const Logo = ({ className, url, variant }: Props) => {
  return (
    <Link href={Routes.ROOT} className="block shrink-0">
      <Image
        src={variant === "dark" ? "/logo-dark.png" : url || "/logo.svg"}
        alt="Mawtin Logo"
        width={70}
        height={70}
        className={className}
        priority
      />
    </Link>
  );
};

export default Logo;
