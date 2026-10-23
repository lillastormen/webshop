import { defineConfig } from "cypress";
import execa from "execa";

const findBrowser = () => {
  const browserPath =
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";

  return execa(browserPath, ["--version"]).then((result) => {
    const match = /Brave Browser (\d+\.\d+\.\d+\.\d+)/.exec(result.stdout);

    if (!match) {
      throw new Error("Could not find the version for Brave");
    }

    const version = match[1];
    const majorVersion = parseInt(version.split(".")[0], 10);

    return {
      name: "brave",
      channel: "stable",
      family: "chromium" as const,
      displayName: "Brave",
      version,
      path: browserPath,
      majorVersion,
      isHeaded: true,
      isHeadless: false,
    };
  });
};

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      return findBrowser().then((browser) => {
        config.browsers.push(browser as any);
        return config;
      });
    },
  },
});
