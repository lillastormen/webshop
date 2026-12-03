import type { Request, Response } from "express";
import { createOrder, getOrders, updateOrderStatus } from "./orderService.js";
import type { CreateOrderInput } from "./types.js";

function isCreateOrderInput(body: unknown): body is CreateOrderInput {
  if (
    typeof body !== "object" ||
    body === null ||
    !("items" in body) ||
    !Array.isArray(body.items)
  ) {
    return false;
  }

  return body.items.every(
    (item: unknown) =>
      typeof item === "object" &&
      item !== null &&
      "productId" in item &&
      typeof item.productId === "number" &&
      "quantity" in item &&
      typeof item.quantity === "number",
  );
}

export async function createOrderController(
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  req: Request<{}, {}, unknown>,
  res: Response,
) {
  if (!isCreateOrderInput(req.body)) {
    res.status(400).json({
      error: "Provide items array with productId and quantity for each item",
    });

    return;
  }

  try {
    const order = await createOrder(req.body);

    res.status(201).json(order);
  } catch (error) {
    console.error("Failed to create order: ", error);

    res.status(500).json({
      error: "Could not create order. Please try again",
    });
  }
}

export async function getOrdersController(req: Request, res: Response) {
  try {
    const orders = await getOrders();

    res.status(200).json(orders);
  } catch (error) {
    console.error("Failed to fetch orders: ", error);

    res.status(500).json({
      error: "Could not fetch orders. Please try again",
    });
  }
}

export async function updateOrderStatusController(
  req: Request<{ id: string }, unknown, unknown>,
  res: Response,
) {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    res.status(400).json({ error: "Invalid order ID" });
    return;
  }

  const body = req.body;

  if (typeof body !== "object" || body === null || !("status" in body)) {
    res.status(400).json({ error: "Provide an order status" });
    return;
  }

  const status = body.status;

  if (
    status !== "confirmed" &&
    status !== "shipped" &&
    status !== "delivered" &&
    status !== "cancelled"
  ) {
    res.status(400).json({ error: "Invalid order status" });
    return;
  }

  try {
    const order = await updateOrderStatus(id, status);

    if (!order) {
      res.status(400).json({ error: "Order not found" });
      return;
    }

    res.status(200).json(order);
  } catch (error) {
    console.error("Failed to update order status: ", error);

    res.status(500).json({
      error: "Could not update order status. Please try again.",
    });
  }
}
