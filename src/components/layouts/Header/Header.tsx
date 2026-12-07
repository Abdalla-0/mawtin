import Logo from "@/components/application/Logo";
import { DemoLoginButton } from "@/components/shared/DemoLoginButton";
import LocaleSwitcher from "@/components/shared/Togglers/LocaleSwitcher";
import { ThemeToggler } from "@/components/shared/Togglers/ThemeToggler";
import { Separator } from "@/components/ui/separator";
import { MobileMenu, Navbar } from ".";
import UserActions from "./Actions/UserActions";
import { Suspense } from "react";

type Props = {
  logoUrl?: string;
  contactPhone?: string;
};
const Header = ({ logoUrl }: Props) => {
  return (
    <header className="bg-linear-to-t from-[#0E1B1B]/0 to-[#0E1B1B]/70 z-10">
      <div className="container">
        <div className="flex items-center justify-between gap-4 h-28 pb-7 border-b border-[rgb(85,103,119,30%)]">
          {/* logo  */}
          <Logo url={logoUrl} className="w-32 h-auto" />

          {/* navbar */}
          <Navbar />

          {/* actions  */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-4 md:gap-6">
              {/* demo  */}
              <DemoLoginButton className="max-lg:hidden border-accent text-accent hover:text-foreground hover:bg-accent" />
              {/* theme  */}
              <ThemeToggler />
              {/* locale  */}
              <Suspense fallback={null}>
                <LocaleSwitcher />
              </Suspense>
              <Separator
                orientation="vertical"
                className="h-5! max-lg:hidden"
              />
              {/* user actions */}
              <UserActions className="max-lg:hidden" />
              <MobileMenu />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
