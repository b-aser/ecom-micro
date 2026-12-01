import { catagories, db, products } from "@repo/product-db";
import type { InferInsertModel } from "drizzle-orm";
import type { Context } from "hono";
import type { AuthEnv } from "../middleware/authMiddleware.js";

type NewCatagory = InferInsertModel<typeof catagories>;

export const createCatagory = async (c: Context<AuthEnv>) => {
  const data: NewCatagory = await c.req.json();

  const [catagory] = await db.insert(catagories).values(data).returning();
  return c.json({ catagory }, 201);
};
export const updateCatagory = async (c: Context<AuthEnv>) => {};
export const deleteCatagory = async (c: Context<AuthEnv>) => {};
export const getCatagories = async (c: Context<AuthEnv>) => {};
