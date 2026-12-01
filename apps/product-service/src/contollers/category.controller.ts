import { categories, db, products } from "@repo/product-db";
import { eq, type InferInsertModel } from "drizzle-orm";
import type { Context } from "hono";
import type { AuthEnv } from "../middleware/authMiddleware.js";

type NewCatagory = InferInsertModel<typeof categories>;
type UpdateCatagory = InferInsertModel<typeof categories>;

export const createCategory = async (c: Context<AuthEnv>) => {
  const data: NewCatagory = await c.req.json();

  const [catagory] = await db.insert(categories).values(data).returning();
  return c.json({ catagory }, 201);
};

export const updateCategory = async (c: Context<AuthEnv>) => {
  const id = Number(c.req.param("id"));
  if (!Number.isInteger(id)) {
    return c.json({ message: "Invalid catagory id!" }, 400);
  }

  const data: Partial<UpdateCatagory> = await c.req.json();
  const [updatedCatagory] = await db
    .update(categories)
    .set(data)
    .where(eq(categories.id, id))
    .returning();

  if (!updatedCatagory) {
    return c.json({ message: "Category not found!" }, 404);
  }

  return c.json({ category: updatedCatagory }, 200);
};

export const deleteCategory = async (c: Context<AuthEnv>) => {
  const id = Number(c.req.param("id"));
  if (!Number.isInteger(id)) {
    return c.json({ message: "Invalid product id!" }, 400);
  }

  const deletedCategory = await db
    .delete(categories)
    .where(eq(categories.id, id))
    .returning();

  if (deletedCategory.length === 0) {
  return c.json({ message: "Category not found!" }, 404);
}

  return c.json({ category: deletedCategory }, 200);
};

export const getCategories = async (c: Context<AuthEnv>) => {
  const catagories = await db.query.categories.findMany();
  if (!catagories) {
    return c.json({ message: "No category found!" }, 404);
  }
  return c.json(catagories, 200);
};
