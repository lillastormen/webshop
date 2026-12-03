export const fakeAdmin = { id: 1, email: "admin@test.com" };

export const AUTH_URLS = {
  login: "**/api/auth/login",
  logout: "**/api/auth/logout",
  checkedLoggedIn: "**/api/auth/checkLoggedIn",
};

export const stubAuth = (startLoggedIn: boolean) => {
  let loggedIn = startLoggedIn;

  cy.intercept("GET", AUTH_URLS.checkedLoggedIn, (req) => {
    req.reply(
      loggedIn
        ? { statusCode: 200, body: { user: fakeAdmin } }
        : { statuscode: 401, body: { error: "Not logged in" } },
    );
  }).as("checkLoggedIn");

  cy.intercept("POST", AUTH_URLS.login, (req) => {
    loggedIn = true;

    req.reply({ statusCode: 200, body: { user: fakeAdmin } });
  }).as("login");

  cy.intercept("POST", AUTH_URLS.logout, (req) => {
    loggedIn = false;

    req.reply({ statusCode: 204 });
  }).as("logout");
};
