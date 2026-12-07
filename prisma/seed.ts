import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

// ==========================
// Images
// ==========================

const IMG = {
  coralGables:
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=85",
  villa:
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=85",
  merrick:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=85",
  office:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=85",
  estate:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85",
  apartment:
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=85",
};

// ==========================
// Categories
// ==========================

async function seedCategories() {
  const categories = [
    {
      slug: "residential",
      name: "Residential",
      en: "Residential",
      ar: "سكني",
    },
    {
      slug: "commercial",
      name: "Commercial",
      en: "Commercial",
      ar: "تجاري",
    },
    {
      slug: "office",
      name: "Office",
      en: "Office",
      ar: "مكاتب",
    },
  ];

  const categoryMap: Record<string, string> = {};

  for (const category of categories) {
    const row = await prisma.projectCategory.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        translations: {
          deleteMany: {},
          create: [
            { language: "en", title: category.en },
            { language: "ar", title: category.ar },
          ],
        },
      },
      create: {
        slug: category.slug,
        name: category.name,
        translations: {
          create: [
            { language: "en", title: category.en },
            { language: "ar", title: category.ar },
          ],
        },
      },
    });

    categoryMap[category.slug] = row.id;
  }

  return categoryMap;
}

// ==========================
// Projects
// ==========================

type CategoryMap = Record<string, string>;

type ProjectSeed = {
  slug: string;
  name: string;
  image: string;
  gallery: string[];
  price: number;
  listingType: "SALE" | "RENT";

  area?: number;
  bedrooms?: number;
  bathrooms?: number;
  parking?: number;

  location: string;
  mapUrl?: string;
  features: string[];
  category: string;
  isFeatured: boolean;

  en: {
    title: string;
    description: string;
    longDescription: string;
  };

  ar: {
    title: string;
    description: string;
    longDescription: string;
  };
};

function getProjects(): ProjectSeed[] {
  return [
    {
      slug: "home-in-coral-gables",
      name: "Home in Coral Gables",
      image: IMG.coralGables,
      gallery: [IMG.coralGables],
      price: 3100,
      listingType: "RENT",
      area: 2400,
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      location: "Coral Gables, FL 33158, USA",
      features: [
        "Garden",
        "Swimming Pool",
        "Modern Kitchen",
        "Private Parking",
        "Outdoor Space",
      ],
      category: "residential",
      isFeatured: true,
      en: {
        title: "Home in Coral Gables",
        description:
          "A beautiful family home in the heart of Coral Gables, surrounded by greenery and peaceful streets.",
        longDescription:
          "Discover comfortable living in this beautiful Coral Gables residence. Featuring spacious interiors, elegant architectural details, and a welcoming outdoor space, this home offers the perfect balance of comfort and convenience. Ideal for families looking for a peaceful residential experience.",
      },
      ar: {
        title: "منزل في كورال جابلز",
        description:
          "منزل عائلي أنيق في قلب كورال جابلز، محاط بالمساحات الخضراء والشوارع الهادئة.",
        longDescription:
          "استمتع بتجربة سكنية مميزة في هذا المنزل الجميل في كورال جابلز. يتميز بمساحات داخلية واسعة وتفاصيل معمارية أنيقة ومساحة خارجية مريحة، ليقدم مزيجًا مثاليًا من الراحة والعملية، وهو مناسب للعائلات الباحثة عن حياة هادئة.",
      },
    },

    {
      slug: "villa-on-hollywood-boulevard",
      name: "Villa on Hollywood Boulevard",
      image: IMG.villa,
      gallery: [IMG.villa],
      price: 740000,
      listingType: "SALE",
      area: 3200,
      bedrooms: 5,
      bathrooms: 4,
      parking: 3,
      location: "Hollywood Boulevard, Hollywood, FL 33020, USA",
      features: [
        "Swimming Pool",
        "Private Garden",
        "Luxury Kitchen",
        "Smart Home",
        "Outdoor Lounge",
      ],
      category: "residential",
      isFeatured: true,
      en: {
        title: "Villa on Hollywood Boulevard",
        description:
          "An exceptional luxury villa featuring elegant architecture, spacious interiors, and a beautiful private pool.",
        longDescription:
          "Experience refined living in this impressive luxury villa. Designed with attention to every detail, the property features generous living spaces, contemporary finishes, and a private swimming pool. Its elegant design and premium amenities make it an outstanding choice for modern family living.",
      },
      ar: {
        title: "فيلا في هوليوود بوليفارد",
        description:
          "فيلا فاخرة بتصميم معماري مميز ومساحات داخلية واسعة وحمام سباحة خاص.",
        longDescription:
          "استمتع بأسلوب حياة راقٍ في هذه الفيلا الفاخرة المصممة بعناية فائقة. تضم العقار مساحات معيشة واسعة وتشطيبات عصرية وحمام سباحة خاص. يجمع التصميم بين الأناقة والراحة، مما يجعلها خيارًا مميزًا للحياة العائلية العصرية.",
      },
    },

    {
      slug: "home-in-merrick-way",
      name: "Home in Merrick Way",
      image: IMG.merrick,
      gallery: [IMG.merrick],
      price: 540000,
      listingType: "SALE",
      area: 2100,
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      location: "Merrick Way, Miami, FL 33134, USA",
      features: [
        "Large Garden",
        "Family Living Room",
        "Modern Interior",
        "Private Parking",
        "Natural Lighting",
      ],
      category: "residential",
      isFeatured: false,
      en: {
        title: "Home in Merrick Way",
        description:
          "A charming family residence combining timeless architecture with comfortable modern living.",
        longDescription:
          "Located in a desirable residential neighborhood, this home offers a welcoming atmosphere and practical living spaces. Its attractive exterior, spacious garden, and thoughtfully designed interiors create a comfortable environment for everyday family life.",
      },
      ar: {
        title: "منزل في ميريك واي",
        description:
          "منزل عائلي مميز يجمع بين التصميم المعماري الكلاسيكي والراحة العصرية.",
        longDescription:
          "يقع هذا المنزل في منطقة سكنية مميزة، ويوفر أجواءً مريحة ومساحات عملية للحياة اليومية. يتميز بواجهة جذابة وحديقة واسعة وتصميم داخلي مدروس، ليمنح العائلة بيئة مثالية للعيش والاستمتاع بالهدوء.",
      },
    },

    {
      slug: "office-space-at-northwest-107th",
      name: "Office Space at Northwest 107th",
      image: IMG.office,
      gallery: [IMG.office],
      price: 380,
      listingType: "RENT",
      area: 2800,
      bedrooms: 0,
      bathrooms: 2,
      parking: 5,
      location: "Northwest 107th Avenue, Doral, FL 33178, USA",
      features: [
        "Open Workspace",
        "Meeting Rooms",
        "Reception Area",
        "Private Parking",
        "High-Speed Internet",
      ],
      category: "office",
      isFeatured: true,
      en: {
        title: "Office Space at Northwest 107th",
        description:
          "A modern office space designed to support productivity, collaboration, and business growth.",
        longDescription:
          "A professional workspace in a convenient business location. The property offers flexible office areas, dedicated meeting spaces, and practical amenities to support teams of different sizes. An excellent option for businesses seeking a functional and accessible working environment.",
      },
      ar: {
        title: "مساحة مكتبية في نورث ويست 107",
        description:
          "مساحة مكتبية عصرية مصممة لدعم الإنتاجية والتعاون ونمو الأعمال.",
        longDescription:
          "مساحة عمل احترافية في موقع تجاري مميز. يوفر العقار مساحات مكتبية مرنة وغرف اجتماعات مجهزة ومرافق عملية تناسب فرق العمل بمختلف أحجامها. خيار مناسب للشركات التي تبحث عن بيئة عمل عملية وسهلة الوصول.",
      },
    },

    {
      slug: "coral-gables-family-estate",
      name: "Home in Coral Gables",
      image: IMG.estate,
      gallery: [IMG.estate],
      price: 8800,
      listingType: "RENT",
      area: 3500,
      bedrooms: 5,
      bathrooms: 4,
      parking: 3,
      location: "Jeronimo Drive, Coral Gables, FL 33146, USA",
      features: [
        "Luxury Garden",
        "Swimming Pool",
        "Spacious Bedrooms",
        "Modern Kitchen",
        "Private Parking",
      ],
      category: "residential",
      isFeatured: true,
      en: {
        title: "Home in Coral Gables",
        description:
          "An elegant estate with generous living spaces, beautiful outdoor areas, and premium finishes.",
        longDescription:
          "This impressive Coral Gables property offers a refined residential experience with spacious rooms, carefully selected finishes, and inviting outdoor areas. Designed for comfortable family living, the estate combines privacy, elegance, and everyday functionality.",
      },
      ar: {
        title: "منزل في كورال جابلز",
        description:
          "عقار سكني أنيق بمساحات واسعة ومناطق خارجية جميلة وتشطيبات فاخرة.",
        longDescription:
          "يقدم هذا العقار المميز في كورال جابلز تجربة سكنية راقية، مع غرف واسعة وتشطيبات مختارة بعناية ومساحات خارجية جذابة. صُمم ليناسب الحياة العائلية المريحة، ويجمع بين الخصوصية والأناقة والعملية.",
      },
    },

    {
      slug: "luxury-apartment",
      name: "Luxury Apartment",
      image: IMG.apartment,
      gallery: [IMG.apartment],
      price: 50500,
      listingType: "SALE",
      area: 1920,
      bedrooms: 4,
      bathrooms: 2,
      parking: 2,
      location: "Downtown Miami, Miami, FL 33130, USA",
      features: [
        "Modern Interior",
        "Open Kitchen",
        "Luxury Finishes",
        "Large Windows",
        "Private Parking",
      ],
      category: "residential",
      isFeatured: false,
      en: {
        title: "Luxury Apartment",
        description:
          "A sophisticated apartment featuring contemporary interiors, premium finishes, and an open living space.",
        longDescription:
          "Discover modern urban living in this stylish luxury apartment. The property features carefully designed interiors, an open living area, and elegant finishing details. Large windows bring natural light into the space, creating a warm and inviting atmosphere.",
      },
      ar: {
        title: "شقة فاخرة",
        description:
          "شقة راقية بتصميم داخلي عصري وتشطيبات مميزة ومساحة معيشة مفتوحة.",
        longDescription:
          "اكتشف أسلوب الحياة العصرية في هذه الشقة الفاخرة. تتميز بتصميم داخلي مدروس ومساحة معيشة مفتوحة وتفاصيل تشطيب أنيقة. تسمح النوافذ الواسعة بدخول الضوء الطبيعي، مما يخلق أجواءً دافئة ومريحة.",
      },
    },
  ];
}

// ==========================
// Seed Projects
// ==========================

async function seedProjects(categoryMap: CategoryMap) {
  const projects = getProjects();

  for (const project of projects) {
    const categoryId = categoryMap[project.category];

    if (!categoryId) {
      throw new Error(`Category "${project.category}" was not found.`);
    }

    await prisma.project.upsert({
      where: { slug: project.slug },

      update: {
        name: project.name,
        image: project.image,
        gallery: project.gallery,
        price: project.price,
        listingType: project.listingType,
        area: project.area,
        bedrooms: project.bedrooms,
        bathrooms: project.bathrooms,
        parking: project.parking,
        location: project.location,
        features: project.features,
        isFeatured: project.isFeatured,
        isPublished: true,

        translations: {
          deleteMany: {},
          create: [
            {
              language: "en",
              title: project.en.title,
              description: project.en.description,
              longDescription: project.en.longDescription,
            },
            {
              language: "ar",
              title: project.ar.title,
              description: project.ar.description,
              longDescription: project.ar.longDescription,
            },
          ],
        },

        categories: {
          deleteMany: {},
          create: [{ categoryId }],
        },
      },

      create: {
        slug: project.slug,
        name: project.name,
        image: project.image,
        gallery: project.gallery,
        price: project.price,
        listingType: project.listingType,
        area: project.area,
        bedrooms: project.bedrooms,
        bathrooms: project.bathrooms,
        parking: project.parking,
        location: project.location,
        features: project.features,
        isFeatured: project.isFeatured,
        isPublished: true,

        translations: {
          create: [
            {
              language: "en",
              title: project.en.title,
              description: project.en.description,
              longDescription: project.en.longDescription,
            },
            {
              language: "ar",
              title: project.ar.title,
              description: project.ar.description,
              longDescription: project.ar.longDescription,
            },
          ],
        },

        categories: {
          create: [{ categoryId }],
        },
      },
    });

    console.log(`Seeded project: ${project.slug}`);
  }
}

// ==========================
// Main
// ==========================

async function main() {
  console.log("Seeding project categories...");

  const categoryMap = await seedCategories();

  console.log("Seeding 6 projects...");

  await seedProjects(categoryMap);

  console.log("Seed completed successfully!");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
