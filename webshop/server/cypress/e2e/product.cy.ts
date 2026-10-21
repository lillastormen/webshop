import {
  createProduct,
  getProduct,
  updateProduct,
  clearProducts,
  deleteProduct,
} from "../../src/admin/product.js";
import { Product } from "../../src/admin/types.js";

describe("Product editing", () => {
  beforeEach(() => {
    clearProducts();
  });

  it("shall create a new product with ID", () => {
    const addNewProduct: Product = {
      name: "Test product",
      price: 100,
      description: "A test",
      inStock: 10,
      imageUrl: "img.png",
      category: "Tests",
    };

    const createdProduct = createProduct(addNewProduct);

    expect(createdProduct.id).to.exist;
    expect(createdProduct.name).to.equal("Test product");
  });

  it("shall read all products from a list", () => {
    const products = getProduct();

    expect(Array.isArray(products)).to.equal(true);
  });

  it("shall update the product", () => {
    const productToBeUpdated = createProduct({
      name: "Updated test shoe",
      price: 100,
      description: "An updated test shoe",
      inStock: 10,
      imageUrl: "img.png",
      category: "Tests",
    });

    const updatedProduct = updateProduct(productToBeUpdated.id!, {
      price: 150,
    });

    expect(updatedProduct?.price).to.equal(150);
    expect(updatedProduct?.name).to.equal("Updated test shoe");
  });

  it("shall delete the product", () => {
    const productToBeDeleted = createProduct({
      name: "Deleted test shoe",
      price: 100,
      description: "A deleted test shoe",
      inStock: 10,
      imageUrl: "img.png",
      category: "Tests",
    });

    deleteProduct(productToBeDeleted.id!);

    const products = getProduct();
    const foundProduct = products.find((p) => p.id === productToBeDeleted.id);

    expect(foundProduct).to.not.exist;
  });
});
