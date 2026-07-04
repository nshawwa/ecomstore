import db from "../db";
import * as schema from "../schema";

const medias = [
  {
    id: "1",
    key: "public/bathroom-planning.jpg",
    alt: "bathroom-planning-category",
  },
  {
    id: "2",
    key: "public/kitchen-planning.jpg",
    alt: "kitchen-planning-category",
  },
  {
    id: "3",
    key: "public/living-room-planning.jpg",
    alt: "living-room-planning-category",
  },
  {
    id: "4",
    key: "public/bedroom-planning.jpg",
    alt: "bedroom-planning-category",
  },
];

const seedMedias = async () => {
  try {
    const insertedMedia = await db
      .insert(schema.medias)
      .values(medias)
      .onConflictDoNothing()
      .returning();
    console.log(`Medias seeded: ${insertedMedia.length}`);
  } catch (err) {
    console.log("Error happen while inserting Media", err);
  }
};
export default seedMedias;
