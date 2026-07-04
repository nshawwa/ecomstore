import * as dotenv from "dotenv";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";
import * as seed from "./seedData";
import { exit } from "process";

dotenv.config();
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing");
}

const queryClient = postgres(process.env.DATABASE_URL);
export const db = drizzle(queryClient, { schema });

const seeddata = async () => {
  await db.delete(schema.orderLines);
  await db.delete(schema.orders);
  await db.delete(schema.carts);
  await db.delete(schema.wishlist);
  await db.delete(schema.productMedias);
  await db.delete(schema.comments);
  await db.delete(schema.products);
  await db.delete(schema.collections);
  await db.delete(schema.medias);

  await seed.medias();
  await seed.collections();
  await seed.products();

  exit();
};

seeddata();
