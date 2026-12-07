import { Prisma } from "@/generated/prisma/client";

// Database Types
export type TSiteSettings = Prisma.SiteSettingsGetPayload<{
  include: {
    translations: true;
  };
}>;

export type THomePageSettingsDB = Prisma.HomePageSettingsGetPayload<{
  include: {
    translations: true;
  };
}>;

// Home Page Settings
export type THomePageSettings = {
  hero: {
    image: string;
    title: string;
    description: string;
    button1Link: string;
    button2Link: string;
    button1Text: string;
    button2Text: string;
  };

  features: {
    title: string;
    subtitle: string;
    description: string;
    cards: {
      icon: string;
      title: string;
      description: string;
    }[];
  };

  ads: {
    image: string;
    link: string;
    title: string;
    description: string;
    buttonText: string;
  };

  testimonials: {
    title: string;
    subtitle: string;
    description: string;
  };

  contact: {
    image: string;
    title: string;
    description: string;
  };

  controls: {
    showTrending: boolean;
    showAds: boolean;
    showTestimonials: boolean;
  };
};
