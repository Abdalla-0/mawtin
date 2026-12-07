
import { getTranslations } from "next-intl/server";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("profile.main"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

const ProfilePage = async () => {
  return <></>;
};

export default ProfilePage;
