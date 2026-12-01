import { relations } from "drizzle-orm";
import {
  doublePrecision,
  integer,
  json,
  pgTable,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name").notNull(),
  slug: varchar("slug").unique().notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const products = pgTable("products", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name").notNull(),
  shortDescription: varchar("short_description").notNull(),
  description: varchar("description").notNull(),
  price: doublePrecision("price").notNull(),
  sizes: varchar("sizes").array(),
  colors: varchar("colors").array(),
  images: json("images").notNull(),
  categorySlug: varchar("catagory_slug").references(() => categories.slug, {
    onDelete: "cascade",onUpdate: "cascade"
  }).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

//------------------Relations----------------------
export const productRelations = relations(products, ({ one }) => ({
  catagory: one(categories, {
    fields: [products.categorySlug],
    references: [categories.slug],
  }),
}));

export const catagoryRelations = relations(categories, ({ many }) => ({
  products: many(products),
}));


// ----------------Types---------------------------
export type Products = typeof products.$inferSelect;
export type Catagories = typeof categories.$inferSelect;