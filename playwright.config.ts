import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

const isHarnessBuilt = existsSync("dist_harness/index.html");
const keycloakUrl = process.env.KEYCLOAK_URL ?? "http://localhost:8080";

export default defineConfig({
    testDir: "tests",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.02, animations: "disabled" } },
    snapshotPathTemplate: "{testDir}/__screenshots__/{arg}{ext}",
    reporter: [["list"], ["html", { open: "never" }]],
    use: { ...devices["Desktop Chrome"], locale: "de-DE", trace: "retain-on-failure" },
    projects: [
        {
            name: "pages",
            testDir: "tests/pages",
            use: { baseURL: "http://localhost:4173" }
        },
        {
            name: "e2e",
            testDir: "tests/e2e",
            fullyParallel: false,
            use: { baseURL: keycloakUrl }
        }
    ],
    webServer: isHarnessBuilt
        ? {
              command: "node scripts/serve-harness.mjs",
              url: "http://localhost:4173",
              reuseExistingServer: !process.env.CI
          }
        : undefined
});
