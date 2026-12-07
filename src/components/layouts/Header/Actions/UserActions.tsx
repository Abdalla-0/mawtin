import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User2 } from "lucide-react";
import UserDropdown from "./UserDropdown";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";
import { getTranslations } from "next-intl/server";

type Props = {
  className?: string;
};

const UserActions = async ({ className }: Props) => {
  const session = await auth();
  const user = session?.user || null;

  const t = await getTranslations("navbar");

  return (
    <div className="max-lg:hidden">
      {user ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className={cn(
                "relative text-muted overflow-hidden rounded-full",
                user?.image && "border border-border",
                className,
              )}
            >
              {user.image ? (
                <Image
                  src={user.image}
                  fill
                  alt="Profile Image"
                  className="object-cover"
                />
              ) : (
                <span className="element-center bg-muted size-10">
                  <User2 size={32} className="text-accent" />
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <UserDropdown user={user} />
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <div className="flex items-center gap-1">
          <Button variant="ghost" className="p-0 text-xs text-accent" asChild>
            <Link href={Routes.LOGIN}>{t("login")}</Link>
          </Button>
          <span className="text-accent">/</span>
          <Button variant="ghost" className="p-0 text-xs text-accent" asChild>
            <Link href={Routes.REGISTER}>{t("register")}</Link>
          </Button>
        </div>
      )}
    </div>
  );
};

export default UserActions;
