import { defineConfig } from "cypress";
import execa from "execa";
import { existsSync } from "fs";

const BRAVE_PATH =
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";

const findBrave = async (): Promise<Cypress.Browser | null> => {
  if (!existsSync(BRAVE_PATH)) return null;

  try {
    const { stdout } = await execa(BRAVE_PATH, ["--version"]);
    const match = /Brave Browser (\d+\.\d+\.\d+\.\d+)/.exec(stdout);
    if (!match) return null;

    const version = match[1];

    return {
      name: "brave",
      channel: "stable",
      family: "chromium",
      displayName: "Brave",
      version,
      path: BRAVE_PATH,
      majorVersion: parseInt(version.split(".")[0], 10),
      isHeaded: true,
      isHeadless: false,
    } as Cypress.Browser;
  } catch {
    return null;
  }
};

export default defineConfig({
  component: {
    devServer: {
      framework: "react",
      bundler: "vite",
    },

    async setupNodeEvents(_on, config) {
      const brave = await findBrave();

      if (brave) config.browsers.push(brave);

      return config;
    },
  },

  e2e: {
    baseUrl: "http://localhost:5173",
    specPattern: "cypress/e2e/**/*.cy.ts",

    async setupNodeEvents(_on, config) {
      const brave = await findBrave();

      if (brave) config.browsers.push(brave);

      return config;
    }
  }
});
