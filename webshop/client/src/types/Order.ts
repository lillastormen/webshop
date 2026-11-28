export type CreateOrderInput = {
  items: {
    productId: number;
    quantity: number;
  }[];
};

export type Order = {
  id: number;
  createdAt: string;
};

export type OrderItem = {
  id: number;
  orderId: number;
  productId: number | null;
  productName: string;
  quantity: number;
  unitPrice: number;
};

export type OrderWithItems = Order & {
  items: OrderItem[];
};
