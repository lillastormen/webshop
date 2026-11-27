import type { CreateOrderInput, Order } from "../types/Order";

const API_URL = import.meta.env.VITE_API_URL;

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const response = await fetch(`${API_URL}/api/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Could not place your order. Please try again. ");
  }

  return response.json();
}
