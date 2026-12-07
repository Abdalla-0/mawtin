"use client";

import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ChevronUp, LogOut, User, User2 } from "lucide-react";
import { Session } from "next-auth";
import { signOut } from "next-auth/react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

type Props = {
  user: Session["user"] | null;
  onClose: () => void;
};

const MobileUserActions = ({ user, onClose }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("navbar");
  const router = useRouter();

  const handleNavigation = (route: string) => {
    setIsOpen(false);
    onClose();
    router.push(route);
  };

  const handleLogout = async () => {
    await signOut({ redirect: false });
    onClose();
    router.refresh();
  };

  return (
    <div className="mt-auto border-t border-border pt-5">
      {user ? (
        <div className="space-y-3">
          {/* Account Menu */}
          {isOpen && (
            <div className="space-y-1 rounded-lg bg-muted/10 p-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <button
                onClick={() => handleNavigation(Routes.PROFILE_SETTINGS)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm transition-colors hover:bg-background hover:text-primary rtl:flex-row-reverse"
              >
                <User size={18} />
                {t("profile")}
              </button>

              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm text-destructive transition-colors hover:bg-background rtl:flex-row-reverse"
              >
                <LogOut size={18} />
                {t("logout")}
              </button>
            </div>
          )}

          {/* User Info */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg p-2 text-start transition-colors hover:bg-muted/10",
              isOpen && "bg-muted/10",
            )}
          >
            <div className="relative size-11 shrink-0 overflow-hidden rounded-full border border-border bg-muted/20">
              {user.image ? (
                <Image
                  src={user.image}
                  alt={user.name || "Profile"}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              ) : (
                <User2 className="size-full p-2.5 text-muted-foreground" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                {user.name || user.email || t("profile")}
              </p>
              {user.name && user.email && (
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              )}
            </div>

            <ChevronUp
              size={18}
              className={cn(
                "shrink-0 text-muted-foreground transition-transform duration-300",
                !isOpen && "rotate-180",
              )}
            />
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold">
              {t("welcome")} 
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("signIn")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={() => handleNavigation(Routes.LOGIN)}
              className="w-full"
            >
              {t("login")}
            </Button>

            <Button
              variant="outline"
              onClick={() => handleNavigation(Routes.REGISTER)}
              className="w-full"
            >
              {t("register")}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileUserActions;
