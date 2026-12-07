import { auth } from "@/auth";
import MobileMenuContent from "./Actions/MobileMenuContent.tsx";

const MobileMenu = async () => {
  const session = await auth();

  return <MobileMenuContent user={session?.user ?? null} />;
};

export default MobileMenu;
