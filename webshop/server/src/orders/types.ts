export type CreateOrderItemInput = {
  productId: number;
  quantity: number;
};

export type CreateOrderInput = {
  items: CreateOrderItemInput[];
};

export type OrderStatus = "confirmed" | "shipped" | "delivered" | "cancelled";
