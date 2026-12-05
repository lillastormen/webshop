export const fakeAdmin = { id: 1, email: "admin@test.com" };

export const AUTH_URLS = {
  login: "**/api/auth/login",
  logout: "**/api/auth/logout",
  checkedLoggedIn: "**/api/auth/checkLoggedIn",
};

export const stubAuth = (startLoggedIn: boolean) => {
  let loggedIn = startLoggedIn;

  cy.intercept("GET", AUTH_URLS.checkedLoggedIn, (req) => {
    if (loggedIn) {
      req.reply(200, { user: fakeAdmin });
    } else {
      req.reply(401, { error: "Not logged in" });
    }
  }).as("checkLoggedIn");

  cy.intercept("POST", AUTH_URLS.login, (req) => {
    loggedIn = true;

    req.reply(200, { user: fakeAdmin });
  }).as("login");

  cy.intercept("POST", AUTH_URLS.logout, (req) => {
    loggedIn = false;

    req.reply(204);
  }).as("logout");
};
