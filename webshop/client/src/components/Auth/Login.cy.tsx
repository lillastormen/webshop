import React from "react";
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
});
