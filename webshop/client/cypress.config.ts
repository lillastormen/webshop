import { defineConfig } from "cypress";
import execa from "execa";
import { existsSync } from "fs";
import { loadEnv } from "vite";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import { createEsbuildPlugin } from "@badeball/cypress-cucumber-preprocessor/esbuild";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import codeCoverageTask from "@cypress/code-coverage/task";

const env = loadEnv("development", process.cwd(), "");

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

const ifBraveExists = async (
  _on: Cypress.PluginEvents,
  config: Cypress.PluginConfigOptions,
): Promise<Cypress.PluginConfigOptions> => {
  const brave = await findBrave();

  if (brave) config.browsers.push(brave);

  return config;
};

const setupComponentNodeEvents = async (
  on: Cypress.PluginEvents,
  config: Cypress.PluginConfigOptions,
): Promise<Cypress.PluginConfigOptions> => {
  codeCoverageTask(on, config);
  return ifBraveExists(on, config);
};

const setupE2eNodeEvents = async (
  on: Cypress.PluginEvents,
  config: Cypress.PluginConfigOptions,
): Promise<Cypress.PluginConfigOptions> => {
  await addCucumberPreprocessorPlugin(on, config);

  on(
    "file:preprocessor",
    createBundler({ plugins: [createEsbuildPlugin(config)] }),
  );

  codeCoverageTask(on, config);

  return ifBraveExists(on, config);
};

export default defineConfig({
  component: {
    devServer: {
      framework: "react",
      bundler: "vite",
      viteConfig: {
        server: { port: 5174 },
      },
    },

    setupNodeEvents: setupComponentNodeEvents,
  },

  e2e: {
    specPattern: ["cypress/e2e/**/*.cy.ts", "cypress/e2e/**/*.feature"],

    setupNodeEvents: setupE2eNodeEvents,

    baseUrl: "http://localhost:5173",
    specPattern: "cypress/e2e/**/*.cy.ts",
    setupNodeEvents: ifBraveExists,
  },
  
  expose: {
    SUPABASE_URL: env.VITE_SUPABASE_URL,
  },
});
