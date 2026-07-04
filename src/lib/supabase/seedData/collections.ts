import db from "../db";
import * as schema from "../schema";

const collections = [
  {
    id: "1",
    label: "Bathroom",
    slug: "bathroom",
    title: "Elevate Your Bathroom Experience",
    description:
      "Transform your bathroom with our premium essentials, blending luxury, functionality, and style.",
    featuredImageId: "1",
    order: 4,
    translations: {
      en: {
        label: "Bathroom",
        title: "Elevate Your Bathroom Experience",
        description:
          "Transform your bathroom with our premium essentials, blending luxury, functionality, and style.",
      },
      ar: {
        label: "الحمام",
        title: "ارتقِ بتجربة حمامك",
        description:
          "حوّل حمامك مع مستلزماتنا الفاخرة التي تجمع بين الرقي والوظائف العملية والأناقة.",
      },
    },
  },
  {
    id: "2",
    label: "Kitchen",
    slug: "kitchen-planning",
    title: "Elevate Your Kitchen Experience",
    description:
      "Discover premium kitchen furniture for your perfect culinary space.",
    featuredImageId: "2",
    order: 3,
    translations: {
      en: {
        label: "Kitchen",
        title: "Elevate Your Kitchen Experience",
        description:
          "Discover premium kitchen furniture for your perfect culinary space.",
      },
      ar: {
        label: "المطبخ",
        title: "ارتقِ بتجربة مطبخك",
        description: "اكتشف أثاث المطبخ الفاخر لمساحة طهيك المثالية.",
      },
    },
  },
  {
    id: "3",
    label: "Living Room",
    slug: "living-room-planning",
    title: "Elevate Your Living Room",
    description:
      "Curated furniture pieces to make your living room a true retreat.",
    featuredImageId: "3",
    order: 2,
    translations: {
      en: {
        label: "Living Room",
        title: "Elevate Your Living Room",
        description:
          "Curated furniture pieces to make your living room a true retreat.",
      },
      ar: {
        label: "غرفة المعيشة",
        title: "ارتقِ بغرفة معيشتك",
        description: "قطع أثاث مختارة بعناية لتجعل غرفة معيشتك ملاذاً حقيقياً.",
      },
    },
  },
  {
    id: "4",
    label: "Bedroom",
    slug: "bedroom-planning",
    title: "Elevate Your Bedroom Experience",
    description:
      "Sleep better and live beautifully with our bedroom collection.",
    featuredImageId: "4",
    order: 1,
    translations: {
      en: {
        label: "Bedroom",
        title: "Elevate Your Bedroom Experience",
        description:
          "Sleep better and live beautifully with our bedroom collection.",
      },
      ar: {
        label: "غرفة النوم",
        title: "ارتقِ بتجربة غرفة نومك",
        description: "نم أفضل وعِش بأناقة مع مجموعة غرف النوم لدينا.",
      },
    },
  },
];

const seedCollections = async () => {
  try {
    await db.delete(schema.collections);
    const insertedCollections = await db
      .insert(schema.collections)
      .values(collections)
      .onConflictDoNothing()
      .returning();
    if (insertedCollections != null)
      console.log(`Collections seeded: ${insertedCollections.length}`);
  } catch (err) {
    console.log("Error inserting collections:", err);
  }
};

export default seedCollections;
