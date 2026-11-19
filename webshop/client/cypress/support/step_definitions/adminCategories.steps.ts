import {
  Given,
  When,
  Then,
  type DataTable,
} from "@badeball/cypress-cucumber-preprocessor";

type Category = {
  id: number;
  name: string;
};

const CATEGORIES_URL = "**/api/categories*";
const PRODUCTS_URL = "**/api/products*";

const getCategories = (callback: (categories: Category[]) => void) => {
  cy.fixture<Category[]>("categories.json").then(callback);
};

const findCategoryId = (categories: Category[], name: string): number => {
  const category = categories.find((c) => c.name === name);

  if (!category) {
    throw new Error(`Category ${name} not found in fixture`);
  }

  return category.id;
};

const getCategoryNames = () => {
  cy.get('[data-cy="category-name"]').then(($names) => {
    [...$names].map((element) => {
      element.textContent?.trim();
    });
  });
};

const getCategoryRow = (name: string) => {
  cy.get('[data-cy="category-name"]')
    .filter((_, element) => element.textContent?.trim() === name)
    .closest('[data-cy="category-row"]');
};

const fillInCategoryFormAndSave = (name: string) => {
  if (name) cy.get('[data-cy="category-name-input"]').clear().type(name);
  cy.get('[data-cy="category-submit"]').click();
};

Given("the shop has categories and products", () => {
  cy.intercept("GET", CATEGORIES_URL, { fixture: "categories.json" });
  cy.intercept("GET", PRODUCTS_URL, { fixture: "products.json" });
});

Given("I am on the category management page", () => {
  cy.visit("/admin/categories");
  cy.get('[data-cy="category-page"]').should("be.visible");
});

When();
