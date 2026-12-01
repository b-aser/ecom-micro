import { catagories, db, products } from "@repo/product-db";
import { and, asc, desc, eq, ilike, type InferInsertModel } from "drizzle-orm";
import type { Context } from "hono";
import type { AuthEnv } from "../middleware/authMiddleware.js";

type NewProduct = InferInsertModel<typeof products>;
type UpdateProduct = InferInsertModel<typeof products>;

export const createProduct = async (c: Context<AuthEnv>) => {
  const data: NewProduct = await c.req.json();

  const { colors, images } = data;
  if (!colors || !Array.isArray(colors) || colors.length === 0) {
    return c.json({ message: "Colors array is required" }, 400);
  }

  if (!images || typeof images !== "object") {
    return c.json({ message: "Images object is required" }, 400);
  }

  const missingColors = colors.filter((color) => !(color in images));

  if (missingColors.length > 0) {
    return c.json(
      { message: "Missing images for colors!", missingColors },
      400,
    );
  }

  const imageColors = Object.keys(images);
  const extraColors = imageColors.filter((color) => !colors.includes(color));
  if (extraColors.length > 0) {
    return c.json(
      { message: "Images contain invalid colors!", extraColors },
      400,
    );
  }

  const [product] = await db.insert(products).values(data).returning();
  return c.json({ product }, 201);
};

export const updateProduct = async (c: Context<AuthEnv>) => {

};

export const deleteProduct = async (c: Context<AuthEnv>) => {};

export const getProducts = async (c: Context<AuthEnv>) => {
  const { sort, category, search, limit } = c.req.query();
  const orderBy = (() => {
    switch (sort) {
      case "asc":
        return asc(products.price);

      case "desc":
        return desc(products.price);

      case "oldest":
        return asc(products.createdAt);

      default:
        return desc(products.createdAt);
    }
  })();
  const parsedLimit = limit ? Number(limit) : undefined;
  const query = db
    .select()
    .from(products)
    .innerJoin(catagories, eq(products.catagorySlug, catagories.slug))
    .where(
      and(
        category ? eq(catagories.slug, category) : undefined,
        search ? ilike(products.name, `%${search}%`) : undefined,
      ),
    )
    .orderBy(orderBy)
    .$dynamic();

  const data =
    parsedLimit && Number.isFinite(parsedLimit) && parsedLimit > 0
      ? await query.limit(parsedLimit)
      : await query;

  return c.json({ products: data }, 200);
};

export const getProduct = async (c: Context<AuthEnv>) => {
  const { id } = c.req.param();
  const product = await db.query.products.findFirst({
    where: eq(products.id, Number(id)),
  });

  if (!product) {
    return c.json({ message: "Product not found!" }, 404);
  }

  return c.json({ product }, 200);
};
