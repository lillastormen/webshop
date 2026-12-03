import { db } from "../db/index.js";
import { and, eq, gte, sql } from "drizzle-orm";
import { orders, orderItems, products } from "../db/schema.js";
import type { CreateOrderInput, OrderStatus } from "./types.js";

export async function createOrder(input: CreateOrderInput) {
  if (input.items.length === 0) {
    throw new Error("Your cart is empty");
  }

  for (const item of input.items) {
    if (
      !Number.isSafeInteger(item.productId) ||
      item.productId <= 0 ||
      !Number.isSafeInteger(item.quantity) ||
      item.quantity <= 0
    ) {
      throw new Error();
    }
  }

  return db.transaction(async (tx) => {
    const [order] = await tx.insert(orders).values({}).returning();

    const items = [...input.items];

    for (const item of items) {
      const [product] = await tx
        .update(products)
        .set({
          stock: sql`${products.stock} - ${item.quantity}`,
        })
        .where(
          and(
            eq(products.id, item.productId),
            gte(products.stock, item.quantity),
          ),
        )
        .returning();

      if (!product) {
        throw new Error(`Product ${item.productId} unavaliable`);
      }

      await tx.insert(orderItems).values({
        orderId: order.id,
        productId: product.id,
        productName: product.name,
        quantity: item.quantity,
        unitPrice: product.price,
      });
    }

    return order;
  });
}

export async function getOrders() {
  const allOrders = await db.select().from(orders).orderBy(orders.id);

  const allItems = await db.select().from(orderItems);

  return allOrders.map((order) => ({
    ...order,
    items: allItems.filter((item) => item.orderId === order.id),
  }));
}

export async function updateOrderStatus(id: number, status: OrderStatus) {
  const [order] = await db
    .update(orders)
    .set({ status })
    .where(eq(orders.id, id))
    .returning();

  return order ?? null;
}
