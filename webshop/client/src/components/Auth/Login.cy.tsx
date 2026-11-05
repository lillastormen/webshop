import { LoginForm } from "./Login.js";

describe("Login component", () => {
  it("shall show a login form", () => {
    cy.mount(<LoginForm />);

    cy.get("label").should("contain", "Email:");
    cy.get("label").should("contain", "Password:");

    cy.get('input[type="email"]').should("exist");
    cy.get('input[type="password"]').should("exist");
    cy.get('button[type="submit"]').should("contain", "Log in");
  });

  it("shall call onSubmit with the correct information", () => {
    const onSubmitSpy = cy.spy().as("onSubmitSpy");

    cy.mount(<LoginForm onSubmit={onSubmitSpy} />);

    cy.get('input[type="email"]').type("test@test.com");
    cy.get('input[type="password"]').type("secret12345");
    cy.get('button[type="submit"]').click();

    cy.get("@onSubmitSpy").should("have.been.calledWith", {
      email: "test@test.com",
      password: "secret12345",
    });
  });

  const formFields = [
    { fieldName: "email", message: "Email is required" },
    { fieldName: "password", message: "Password is required" },
  ];

  it("shall have data-cy attributes on the fields and the submit button", () => {
    cy.mount(<LoginForm />);

    cy.get('[data-cy="login-email"]').should("exist");
    cy.get('[data-cy="login-password"]').should("exist");
    cy.get('[data-cy="login-submit"]').should("exist");
  });

  formFields.forEach(({ fieldName, message }) => {
    it(`shall show "${message}" when "${fieldName}" is left empty on blur`, () => {
      cy.mount(<LoginForm />);

      cy.get(`[data-cy="login-${fieldName}-error"]`).should("not.exist");
      cy.get(`[data-cy="login-${fieldName}"]`).focus().blur();
      cy.get(`[data-cy="login-${fieldName}-error"]`)
        .should("be.visible")
        .and("contain", message);
    });

    it(`shall not show an error when ${fieldName} has a value on blur`, () => {
      cy.mount(<LoginForm />);

      cy.get(`[data-cy="login-${fieldName}"]`).type("something").blur();
      cy.get(`[data-cy="login-${fieldName}-error"]`).should("not.exist");
    });
  });

  it("shall show required messages and not call onSubmit when submitting an empty form", () => {
    const onSubmitSpy = cy.spy().as("onSubmitSpy");

    cy.mount(<LoginForm onSubmit={onSubmitSpy} />);

    cy.get('[data-cy="login-submit"]').click();

    formFields.forEach(({ fieldName, message }) => {
      cy.get(`[data-cy="login-${fieldName}-error"]`)
        .should("be.visible")
        .and("contain", message);
    });

    cy.get("@onSubmitSpy").should("not.have.been.called");
  });
});
