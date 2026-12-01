import { relations } from "drizzle-orm";
import {
  doublePrecision,
  integer,
  json,
  pgTable,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const catagories = pgTable("catagories", {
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
  catagorySlug: varchar("catagory_slug").references(() => catagories.slug, {
    onDelete: "cascade",
  }).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

//------------------Relations----------------------
export const productRelations = relations(products, ({ one }) => ({
  catagory: one(catagories, {
    fields: [products.catagorySlug],
    references: [catagories.slug],
  }),
}));

export const catagoryRelations = relations(catagories, ({ many }) => ({
  products: many(products),
}));


// ----------------Types---------------------------
export type Products = typeof products.$inferSelect;
export type Catagories = typeof catagories.$inferSelect;