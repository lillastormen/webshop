import { LoginModal } from "./LoginModal";

describe("Login modal component", () => {
  const mountModal = (error?: string) => {
    const onSubmitSpy = cy.spy().as("onSubmitSpy");
    const onCloseSpy = cy.spy().as("onCloseSpy");

    cy.mount(
      <LoginModal onSubmit={onSubmitSpy} onClose={onCloseSpy} error={error} />,
    );
  };

  it("shall show the login modal with the login form", () => {
    mountModal();

    cy.get('[data-cy="login-modal"]').should("be.visible");
    cy.get('[data-cy="login-modal"]').within(() => {
      cy.get('[data-cy="login-email"]').should("exist");
      cy.get('[data-cy="login-password"]').should("exist");
      cy.get('[data-cy="login-submit"]').should("exist");
    });
  });

  it("shall show the error message at the top when an error is passed", () => {
    mountModal("Invalid login credentials");

    cy.get('[data-cy="login-error"]')
      .should("be.visible")
      .and("contain", "Invalid login credentials");
  });

  it("shall not show an error message when no error is passed", () => {
    mountModal();

    cy.get('[data-cy="login-error"]').should("not.exist");
  });

  it("shall call onSubmit with the login data when the form is submitted", () => {
    mountModal();

    cy.get('[data-cy="login-email"]').type("admin@test.com");
    cy.get('[data-cy="login-password"]').type("secret12345");
    cy.get('[data-cy="login-submit"]').click();

    cy.get("@onSubmitSpy").should("have.been.calledWith", {
      email: "admin@test.com",
      password: "secret12345",
    });
  });

  it("shall call onClose when close button is clicked", () => {
    mountModal();

    cy.get('[data-cy="login-close"]').click();

    cy.get("@onCloseSpy").should("have.been.calledOnce");
  });

  it("shall call onClose when a field is in focus the Escape key is pressed", () => {
    mountModal();

    cy.get('[data-cy="login-email"]').type("{esc}");

    cy.get("@onCloseSpy").should("have.been.calledOnce");
  });

  it("shall call onClose when a field is not in focus and the Escape key is pressed", () => {
    mountModal();

    cy.document().trigger("keydown", { key: "Escape" });
  });

  it("shall call onClose when clicking outside the modal", () => {
    mountModal();

    cy.get('[data-cy="login-backdrop"]').click("topLeft");

    cy.get("@onCloseSpy").should("have.been.calledOnce");
  });

  it("shall not call onClose when clicking inside the modal", () => {
    mountModal();

    cy.get('[data-cy="login-modal"]').click();

    cy.get("@onCloseSpy").should("not.have.been.called");
  });
});
