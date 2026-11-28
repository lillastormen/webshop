import type { CreateOrderInput, Order, OrderWithItems } from "../types/Order";
import { getAuthHeaders } from "./authHeaders";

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

export async function getOrders(): Promise<OrderWithItems[]> {
  const headers = await getAuthHeaders();

  const response = await fetch(`${API_URL}/api/orders`, {
    headers,
  });

  if (!response.ok) {
    throw new Error("Could not fetch orders. Please try again.");
  }

  return response.json();
}
