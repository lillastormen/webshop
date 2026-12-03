import {
  pgTable,
  unique,
  bigint,
  varchar,
  foreignKey,
  check,
  text,
  numeric,
  integer,
  timestamp,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const categories = pgTable(
  "categories",
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 100 }).notNull(),
  },
  (table) => [unique("categories_name_key").on(table.name)],
).enableRLS();

export const products = pgTable(
  "products",
  {
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    description: text(),
    price: numeric({ precision: 10, scale: 2, mode: "number" }).notNull(),
    stock: integer().default(0).notNull(),
    imageUrl: text("image_url").notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    categoryId: bigint("category_id", { mode: "number" }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.categoryId],
      foreignColumns: [categories.id],
      name: "products_category_id_fkey",
    }).onDelete("restrict"),
    check("products_price_check", sql`price >= (0)::numeric`),
    check("products_stock_check", sql`stock >= 0`),
  ],
).enableRLS();

export const orderStatuses = pgTable("order_statuses", {
  code: varchar({ length: 32 }).primaryKey(),
}).enableRLS();

export const orders = pgTable("orders", {
  id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),

  status: varchar({ length: 32 })
    .default("confirmed")
    .notNull()
    .references(() => orderStatuses.code, { onDelete: "restrict" }),

  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
}).enableRLS();

export const orderItems = pgTable(
  "order_items",
  {
    id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),

    orderId: bigint("order_id", { mode: "number" })
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),

    productId: bigint("product_id", { mode: "number" }).references(
      () => products.id,
      { onDelete: "set null" },
    ),

    productName: varchar("product_name", { length: 255 }).notNull(),

    quantity: integer().notNull(),

    unitPrice: numeric("unit_price", {
      precision: 10,
      scale: 2,
      mode: "number",
    }).notNull(),
  },
  (table) => [
    check("order_items_quantity_check", sql`${table.quantity} > 0`),
    check("order_items_price_check", sql`${table.unitPrice} >= 0`),
  ],
).enableRLS();

export const users = pgTable("users", {
  id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  email: text().notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "string" })
    .defaultNow()
    .notNull(),
}).enableRLS();
