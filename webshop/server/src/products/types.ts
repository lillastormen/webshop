export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  imageUrl: string;
  categoryId: number;
};

export type CreateProductInput = Omit<Product, "id">;

export type UpdateProductInput = Partial<CreateProductInput>;