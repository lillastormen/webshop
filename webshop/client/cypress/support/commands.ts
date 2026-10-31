/// <reference types="cypress" />
import { createFakeSession } from "./fakeSession";

const getSupabaseStorageKey = (): string => {
  const url = Cypress.expose("SUPABASE_URL") as string;
  const projectRef = new URL(url).hostname.split(".")[0];

  return `sb-${projectRef}-auth-token`;
};

Cypress.Commands.add("loginAsAdmin", () => {
  cy.visit("/", {
    onBeforeLoad(win) {
      win.localStorage.setItem(
        getSupabaseStorageKey(),
        JSON.stringify(createFakeSession()),
      );
    },
  });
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
