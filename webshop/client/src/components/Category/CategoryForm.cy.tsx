import { CategoryForm } from "./CategoryForm";

type MountOptions = {
  initialName?: string;
  error?: string;
};

const mountForm = ({ initialName, error }: MountOptions = {}) => {
  const onSubmitSpy = cy.spy().as("onSubmitSpy");

  cy.mount(
    <CategoryForm
      initialName={initialName}
      error={error}
      onSubmit={onSubmitSpy}
    />,
  );
};

describe("CategoryForm component", () => {
  it("shall show a name field and a submit button", () => {
    mountForm();

    cy.get('[data-cy="category-name-input"]').should("be.visible");
    cy.get('[data-cy="category-submit"]').should("be.visible");
  });

  it("shall have an empty name field when adding a new category", () => {
    mountForm();

    cy.get('[data-cy="category-name-input"]').should("have.value", "");
  });

  it("shall prefill the name field when editing a category", () => {
    mountForm({ initialName: "Electronics" });

    cy.get('[data-cy="category-name-input"]').should(
      "have.value",
      "Electronics",
    );
  });

  it("shall call onSubmit with the name", () => {
    mountForm();

    cy.get('[data-cy="category-name-input"]').type("Books");
    cy.get('[data-cy="category-submit"]').click();

    cy.get("@onSubmitSpy")
      .should("have.been.calledOnce")
      .and("have.been.calledWith", "Books");
  });

  it("shall remove spaces before and after the name", () => {
    mountForm();

    cy.get('[data-cy="category-name-input"]').type("  Books  ");
    cy.get('[data-cy="category-submit"]').click();

    cy.get("@onSubmitSpy").should("have.been.calledWith", "Books");
  });

  [
    { description: "empty", value: "" },
    { description: "only spaces", value: "   " },
  ].forEach(({ description, value }) => {
    it(`shall show "Name is required" and not call onSubmit when the name is ${description}`, () => {
      mountForm();

      if (value) cy.get('[data-cy="category-name-input"]').type(value);
      cy.get('[data-cy="category-submit"]').click();

      cy.get('[data-cy="category-name-error"]')
        .should("be.visible")
        .and("contain", "Name is required");

      cy.get("@onSubmitSpy").should("not.have.been.called");
    });
  });

  it("shall show an error from the backend in the form", () => {
    mountForm({ error: "Category already exists" });

    cy.get('[data-cy="category-form-error"]')
      .should("be.visible")
      .and("contain", "Category already exists");
  });

  it("shall not show an error box when there is no error", () => {
    mountForm();

    cy.get('[data-cy="category-form-error"]').should("not.exist");
  });
});
