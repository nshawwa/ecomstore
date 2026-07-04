import db from "../db";
import * as schema from "../schema";
import { InsertProducts } from "../schema";

const products = [
  {
    id: "1",
    name: "Aria Marble Basin",
    slug: "aria-marble-basin",
    description:
      "A stunning oval basin crafted from natural marble, bringing timeless elegance to any bathroom.",
    featured: true,
    badge: "new_product" as const,
    rating: "4",
    tags: [],
    featuredImageId: "1",
    collectionId: "1",
    stock: 20,
    price: "349.00",
    translations: {
      en: {
        name: "Aria Marble Basin",
        description:
          "A stunning oval basin crafted from natural marble, bringing timeless elegance to any bathroom.",
      },
      ar: {
        name: "حوض أريا الرخامي",
        description:
          "حوض بيضاوي رائع مصنوع من الرخام الطبيعي، يضفي أناقة خالدة على أي حمام.",
      },
    },
  },
  {
    id: "2",
    name: "Oslo Oak Dining Table",
    slug: "oslo-oak-dining-table",
    description:
      "A minimalist dining table in solid white oak with clean Scandinavian lines, seats up to 6.",
    rating: "3.5",
    featured: true,
    featuredImageId: "2",
    collectionId: "2",
    badge: "featured" as const,
    stock: 32,
    price: "899.00",
    translations: {
      en: {
        name: "Oslo Oak Dining Table",
        description:
          "A minimalist dining table in solid white oak with clean Scandinavian lines, seats up to 6.",
      },
      ar: {
        name: "طاولة طعام أوسلو من البلوط",
        description:
          "طاولة طعام ذات تصميم بسيط من خشب البلوط الأبيض الصلب بخطوط اسكندنافية نظيفة، تتسع لـ 6 أشخاص.",
      },
    },
  },
  {
    id: "3",
    name: "Luna Velvet Sofa",
    slug: "luna-velvet-sofa",
    description:
      "A three-seater sofa upholstered in premium velvet with solid walnut legs. Available in 8 colours.",
    featured: true,
    rating: "5",
    featuredImageId: "3",
    collectionId: "3",
    stock: 30,
    price: "1299.00",
    translations: {
      en: {
        name: "Luna Velvet Sofa",
        description:
          "A three-seater sofa upholstered in premium velvet with solid walnut legs. Available in 8 colours.",
      },
      ar: {
        name: "أريكة لونا المخملية",
        description:
          "أريكة ثلاثية المقعد مكسوة بالمخمل الفاخر مع أرجل من خشب الجوز الصلب. متوفرة بـ 8 ألوان.",
      },
    },
  },
  {
    id: "4",
    name: "Niko Linen Bed Frame",
    slug: "niko-linen-bed-frame",
    description:
      "A low-profile queen bed frame wrapped in natural linen, designed for restful, minimal spaces.",
    featured: true,
    rating: "2",
    featuredImageId: "4",
    collectionId: "4",
    badge: "best_sale" as const,
    stock: 1,
    price: "749.00",
    translations: {
      en: {
        name: "Niko Linen Bed Frame",
        description:
          "A low-profile queen bed frame wrapped in natural linen, designed for restful, minimal spaces.",
      },
      ar: {
        name: "إطار سرير نيكو الكتاني",
        description:
          "إطار سرير كوين منخفض الارتفاع مغلف بالكتان الطبيعي، مصمم للمساحات الهادئة والبسيطة.",
      },
    },
  },
  {
    id: "5",
    name: "Cedar Wall Shelf",
    slug: "cedar-wall-shelf",
    description:
      "Floating wall shelf in solid cedar wood with a natural oil finish. 120cm wide.",
    featured: true,
    rating: "5",
    featuredImageId: "1",
    collectionId: "3",
    badge: "best_sale" as const,
    stock: 0,
    price: "189.00",
    translations: {
      en: {
        name: "Cedar Wall Shelf",
        description:
          "Floating wall shelf in solid cedar wood with a natural oil finish. 120cm wide.",
      },
      ar: {
        name: "رف حائط من خشب الأرز",
        description:
          "رف حائط عائم من خشب الأرز الصلب بتشطيب زيت طبيعي. عرضه 120 سم.",
      },
    },
  },
];

const seedProducts = async () => {
  try {
    await db.delete(schema.products);
    await db
      .insert(schema.products)
      .values(products)
      .onConflictDoNothing()
      .returning();
    console.log(`Products seeded: ${products.length}`);
  } catch (err) {
    console.log("Error inserting products:", err);
  }
};

export default seedProducts;
