import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { AUTH_URLS, stubAuth } from "../fakeAuth";

const fillInFormAndSubmit = (email: string, password: string) => {
  cy.get('[data-cy="login-email"]').type(email);
  cy.get('[data-cy="login-password"]').type(password);
  cy.get('[data-cy="login-submit"]').click();
};

Given("I am not logged in", () => {
  stubAuth(false);
});

Given("I am logged in", () => {
  cy.loginAsAdmin();
});

Given("I am on the shop page", () => {
  cy.visit("/");
});

Given("the login modal is open", () => {
  stubAuth(false);

  cy.visit("/");
  cy.get('[data-cy="admin-link"]').click();
  cy.get('[data-cy="login-modal"]').should("be.visible");
});

Given("there is a {word} error", (problem: string) => {
  const response =
    problem === "network"
      ? { forceNetworkError: true }
      : { statusCode: 500, body: {} };

  cy.intercept("POST", AUTH_URLS.login, response).as("login");
});

Given("I am in the Admin Panel", () => {
  cy.visit("/admin");
  cy.get('[data-cy="admin-panel"]').should("be.visible");
});

When("I click on Admin", () => {
  cy.get('[data-cy="admin-link"]').click();
});

When("I log in with correct credentials", () => {
  fillInFormAndSubmit("admin@test.com", "secret12345");

  cy.wait("@login")
    .its("request.body")
    .should("deep.equal", { email: "admin@test.com", password: "secret12345" });
});

When("I log in with wrong credentials", () => {
  cy.intercept("POST", AUTH_URLS.login, {
    statusCode: 401,
    body: { error: "Invalid login credentials" },
  }).as("login");

  fillInFormAndSubmit("admin@test.com", "wrongpassword");
});

When("I leave the {word} field empty", (field: string) => {
  cy.get(`[data-cy="login-${field}"]`).focus().blur();
});

When("I go directly to the Admin Panel", () => {
  cy.visit("/admin");
});

Then("I see the login modal", () => {
  cy.get('[data-cy="login-modal"]').should("be.visible");
});

Then("I see the Admin Panel", () => {
  cy.location("pathname").should("eq", "/admin");
  cy.get('[data-cy="admin-panel"]').should("be.visible");
});

Then(
  "I see the message {string} under the {word} field",
  (message: string, field: string) => {
    cy.get(`[data-cy="login-${field}-error"]`)
      .should("be.visible")
      .and("contain", message);
  },
);

Then(
  "I see the message {string} at the top of the modal",
  (message: string) => {
    cy.get('[data-cy="login-error"]')
      .should("be.visible")
      .and("contain", message);

    cy.get('[data-cy="login-modal"]').should("be.visible");
  },
);

Then("I am logged out and sent to the shop page", () => {
  cy.wait("@logout");
  cy.location("pathname").should("eq", "/");
});

Then("the Admin link shows {string}", (text: string) => {
  cy.get('[data-cy="admin-link"]').should("have.text", text);
});

Then("I am sent back to the shop page", () => {
  cy.location("pathname").should("eq", "/");
});

Then("I do not see the Admin Panel", () => {
  cy.get('[data-cy="admin-panel"]').should("not.exist");
});
