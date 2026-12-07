import Footer from "@/components/layouts/Footer/Footer";
import Header from "@/components/layouts/Header/Header";
import { CurrencyProvider } from "@/components/shared/providers/CurrencyProvider";
import { ThemeProvider } from "@/components/shared/providers/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { Directions, Languages } from "@/constants/enums";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { getPublicSettings } from "@/server/server-utils";
import "@/styles/globals.css";
import { SessionProvider } from "next-auth/react";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Manrope, Nunito, Readex_Pro, Tajawal } from "next/font/google";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const settings = await getPublicSettings(locale);
  const favicon = settings?.faviconUrl || "/favicon.ico";
  return {
    title: {
      template: `%s | ${settings?.siteName}`,
      default: settings?.siteName,
    },
    description: settings?.siteDescription,
    icons: {
      icon: favicon,
      apple: favicon,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito",
});

// arabic fonts
const readex = Readex_Pro({
  subsets: ["latin", "arabic"],
  variable: "--font-readex",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["latin", "arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const settings = await getPublicSettings(locale);

  return (
    <html
      lang={locale}
      dir={locale === Languages.ARABIC ? Directions.RTL : Directions.LTR}
      suppressHydrationWarning
    >
      <body
        className={cn(
          locale === Languages.ARABIC
            ? `${readex.variable} ${tajawal.variable}`
            : `${manrope.variable} ${nunito.variable}`,
          locale === Languages.ARABIC && "ar",
          "flex flex-col min-h-screen",
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          themes={["light", "dark"]}
        >
          <NextIntlClientProvider>
            <SessionProvider>
              <CurrencyProvider currency={settings?.currencyCode}>
                <Header
                  logoUrl={settings?.logoUrl || ""}
                  contactPhone={settings?.contactPhone}
                />
                <main className="flex-1">{children}</main>
                <Toaster closeButton position="top-center" />
                <Footer
                  logoUrl={settings?.logoUrl || ""}
                  phone={settings?.contactPhone || "+201118125994"}
                  email={settings?.contactEmail}
                />
              </CurrencyProvider>
            </SessionProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
