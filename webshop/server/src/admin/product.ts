// import { supabase } from "../db/supabase.js";
// import { type Product } from "./types.js";

// export const products: Product[] = [];

// export function clearProducts() {
//   products.length = 0;
// }

// export function createProduct(product: Product): Product {
//   const newProduct = {
//     ...product,
//     id: Math.random().toString(36).substring(7),
//   };

//   products.push(newProduct);

//   return newProduct;
// }

// export function getProduct(): Product[] {
//   return products;
// }

// export function updateProduct(
//   id: string,
//   updatedFields: Partial<Product>,
// ): Product | undefined {
//   const productIndex = products.findIndex((p) => p.id === id);

//   if (productIndex === -1) {
//     return undefined;
//   }

//   const currentProduct = products[productIndex];

//   Object.keys(updatedFields).forEach((key) => {
//     const k = key as keyof Product;

//     if (updatedFields[k] !== undefined) {
//       (currentProduct as any)[k] = updatedFields[k];
//     }
//   });

//   return currentProduct;
// }

// export function deleteProduct(id: string): void {
//   const productIndex = products.findIndex((p) => p.id === id);

//   if (productIndex !== -1) {
//     products.splice(productIndex, 1);
//   }
// }
