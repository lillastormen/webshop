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
