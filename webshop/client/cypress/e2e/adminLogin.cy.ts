import { createFakeSession } from "../support/fakeSession";

describe("Admin Login Auth", () => {
  it("Given I am not logged in, When I click Admin, Then the login modal opens", () => {
    cy.visit("/");

    cy.get("[data-cy='admin-link']").click();

    cy.get("data.cy='login-modal").should("be.visible");
  });

  it.only("Given I am logged in, When I click Admin, Then I am redirected to the Admin Panel", () => {
    cy.loginAsAdmin();
    cy.visit("/");

    cy.get('[data-cy="admin-link"]').click();

    cy.location("pathname").should("eq", "/admin");
    cy.get('[data-cy="admin-panel"]').should("be.visible");
  });

  it("Given the login modal is open, When I enter correct credentials, Then I am redirected to the Admin Panel", () => {
    cy.intercept("POST", "**/auth/v1/token*", {
      statusCode: 200,
      body: createFakeSession(),
    }).as("login");

    cy.visit("/");
    cy.get('[data-cy="admin-link"]').click();

    cy.get('[data-cy="login-email"]').type("admin@test.com");
    cy.get('[data-cy="login-password"]').type("secret12345");
    cy.get('[data-cy="login-submit"]').click();

    cy.wait("@login").its("request.body").should("deep.include", {
      email: "admin@test.com",
      password: "secret12345",
    });

    cy.location("pathname").should("eq", "/admin");
    cy.get('[data-cy="admin-panel"]').should("be.visible");
  });

  it("Given the login modal is open, When I leave a field empty (blur), Then a required message is shown under that field", () => {});

  it("Given the login modal is open, When I enter wrong credentials, Then the Supabase error message is shown at the top of the modal", () => {});

  it("Given the login modal is open, When a server or network error occurs, Then an error message is shown at the top of the modal", () => {});
});
