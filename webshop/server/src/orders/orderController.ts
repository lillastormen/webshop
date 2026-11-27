import type { Request, Response } from "express";
import { createOrder, getOrders } from "./orderService.js";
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
      error: "Provide items array with productUd and quantity for each item",
    });

    return;
  }

  try {
    const order = await createOrder(req.body);

    res.status(200).json(order);
  } catch (error) {
    console.error("Failed to ccreate order: ", error);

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
