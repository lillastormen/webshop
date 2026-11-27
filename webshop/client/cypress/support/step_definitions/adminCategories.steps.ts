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

const editCategories = (callback: (categories: Category[]) => void) => {
  cy.fixture<Category[]>("categories.json").then(callback);
};

const findCategoryId = (categories: Category[], name: string): number => {
  const category = categories.find((c) => c.name === name);

  if (!category) {
    throw new Error(`Category ${name} not found in fixture`);
  }

  return category.id;
};

const getCategoryNames = () =>
  cy
    .get('[data-cy="category-name"]')
    .then(($names) =>
      [...$names].map((element) => element.textContent?.trim()),
    );

const getCategoryRow = (name: string) =>
  cy
    .get('[data-cy="category-name"]')
    .filter((_, element) => element.textContent?.trim() === name)
    .closest('[data-cy="category-row"]');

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

When("I click on Manage Categories", () => {
  cy.get('[data-cy="manage-categories-link"]').click();
});

When("I add a category named {string}", (name: string) => {
  editCategories((categories) => {
    const alreadyExists = categories.some((c) => c.name === name);

    if (alreadyExists) {
      cy.intercept("POST", CATEGORIES_URL, {
        statusCode: 409,
        body: { error: "Category already exists" },
      });
    } else {
      const newCategory = { id: 99, name };

      cy.intercept("POST", CATEGORIES_URL, {
        statusCode: 201,
        body: newCategory,
      });

      cy.intercept("GET", CATEGORIES_URL, {
        body: [...categories, newCategory],
      });
    }

    cy.get('[data-cy="add-category"]').click();
    fillInCategoryFormAndSave(name);
  });
});

When(
  "I rename the category from {string} to {string}",
  (oldName: string, newName: string) => {
    editCategories((categories) => {
      const id = findCategoryId(categories, oldName);

      cy.intercept("PATCH", `**/api/categories/${id}`, {
        body: { id, name: newName },
      });

      cy.intercept("GET", CATEGORIES_URL, {
        body: categories.map((c) => (c.id === id ? { id, name: newName } : c)),
      });
    });

    getCategoryRow(oldName).find('[data-cy="edit-category"]').click();
    fillInCategoryFormAndSave(newName);
  },
);

When("I delete the category {string}", (name: string) => {
  cy.on("window:confirm", () => true);

  editCategories((categories) => {
    const id = findCategoryId(categories, name);

    cy.intercept("DELETE", `**/api/categories/${id}`, {
      statusCode: 204,
    });

    cy.intercept("GET", CATEGORIES_URL, {
      body: categories.filter((c) => c.id !== id),
    });
  });

  getCategoryRow(name).find('[data-cy="delete-category"]').click();
});

When("I try to delete the category {string}", (name: string) => {
  editCategories((categories) => {
    const id = findCategoryId(categories, name);

    cy.intercept("DELETE", `**/api/categories/${id}`, {
      statusCode: 409,
      body: { error: "Category is in use" },
    });
  });

  getCategoryRow(name).find('[data-cy="delete-category"]').click();
});

When("I add a category without a name", () => {
  cy.get('[data-cy="add-category"]').click();
  fillInCategoryFormAndSave("");
});

When("I go directly to the category management page", () => {
  cy.visit("/admin/categories");
});

Then("I see the category management page", () => {
  cy.location("pathname").should("eq", "/admin/categories");
  cy.get('[data-cy="category-page"]').should("be.visible");
});

Then("I see these categories:", (table: DataTable) => {
  const expectedCategoryNames = table.hashes().map((row) => row.name);

  getCategoryNames().should("deep.equal", expectedCategoryNames);
});

Then("I see the category {string} in the list", (name: string) => {
  getCategoryNames().should("include", name);
});

Then("I do not see the category {string} in the list", (name: string) => {
  getCategoryNames().should("not.include", name);
});

Then("I see the message {string} at the top of the page", (message: string) => {
  cy.get('[data-cy="category-page-error"]')
    .should("be.visible")
    .and("contain", message);
});

Then("I see the message {string} in the category form", (message: string) => {
  cy.get('[data-cy="category-form-error"]')
    .should("be.visible")
    .and("contain", message);
});

Then(
  "I see the message {string} under the category form field",
  (message: string) => {
    cy.get('[data-cy="category-name-error"]')
      .should("be.visible")
      .and("contain", message);
  },
);
