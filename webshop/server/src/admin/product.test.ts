import { describe, it, expect, beforeEach } from "vitest";
import {
  createProduct,
  getProduct,
  updateProduct,
  clearProducts,
} from "./product.js";
import { type Product } from "./types.js";

describe("Product editing", () => {
  beforeEach(() => {
    clearProducts();
  });

  it("shall create new product with an id", () => {
    const newProduct: Product = {
      name: "Test shue",
      price: 100,
      description: "A test shue",
      inStock: 10,
      imageUrl: "img.png",
      category: "Tests",
    };

    const createdProduct = createProduct(newProduct);

    expect(createdProduct.id).toBeDefined();
    expect(createdProduct.name).toBe("Test shue");
  });

  it("shall fetch all products from a list", () => {
    const products = getProduct();

    expect(Array.isArray(products)).toBe(true);
  });

  it("shall update the price", () => {
    const newProduct = createProduct({
      name: "Updated test shue",
      price: 100,
      description: "An updated test shue",
      inStock: 10,
      imageUrl: "img.png",
      category: "Tests",
    });

    const updatedProduct = updateProduct(newProduct.id!, { price: 150 });

    expect(updatedProduct?.price).toBe(150);
    expect(updatedProduct?.name).toBe("Updated test shue");
  });
});
