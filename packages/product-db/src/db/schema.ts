import { relations } from "drizzle-orm";
import {
  integer,
  json,
  pgTable,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const catagory = pgTable("catagory", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name"),
  slug: varchar("slug").unique(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const products = pgTable("products", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name"),
  shortDescription: varchar("short_description"),
  description: varchar("description"),
  price: integer("price"),
  sizes: varchar("sizes").array(),
  colors: varchar("colors").array(),
  images: json("images"),
  catagorySlug: varchar("catagory_slug").references(() => catagory.slug, {
    onDelete: "cascade",
  }),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

//------------------Relations----------------------
export const productRelations = relations(products, ({ one }) => ({
  catagory: one(catagory, {
    fields: [products.catagorySlug],
    references: [catagory.slug],
  }),
}));

export const catagoryRelations = relations(catagory, ({ many }) => ({
  products: many(products),
}));
