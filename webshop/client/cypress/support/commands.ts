/// <reference types="cypress" />
import { stubAuth } from "./fakeAuth";

Cypress.Commands.add("loginAsAdmin", () => {
  stubAuth(true);
});

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace -- needed to extend Cypress types
  namespace Cypress {
    interface Chainable {
      loginAsAdmin(): Chainable<void>;
    }
  }
}

export {};
