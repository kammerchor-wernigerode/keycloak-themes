import { test, expect } from "@playwright/test";

/**
 * Keycloakify's `kcSanitize` keeps some values that Keycloak's server-side
 * policy drops, see keycloakify#1083. The theme wraps it with a second
 * DOMPurify pass (`src/lib/kcSanitize.ts`, wired through `vite.config.ts`). The
 * error page is rendered by a bundled Keycloakify component, the login page by
 * the theme template. Every call site resolves to the same file, so these two
 * import forms cover them all. A message with a `javascript:` image source must
 * leave no script URL and no event handler in either.
 */
const pages = [
    { name: "login page (theme template)", query: "page=login.ftl&state=unsafe-message" },
    {
        name: "error page (bundled component)",
        query: "page=error.ftl&state=unsafe-message"
    }
];

for (const { name, query } of pages) {
    test(`drops script URLs and event handlers on the ${name}`, async ({ page }) => {
        await page.goto(`/?${query}`);
        await expect(page.locator("h1").first()).toBeVisible();
        await expect(page.locator("#kc-content")).toContainText("kaputt");

        const dangerous = await page
            .locator("#kc-content *")
            .evaluateAll(
                elements =>
                    elements.filter(element =>
                        [...element.attributes].some(
                            ({ name, value }) =>
                                /^on/i.test(name) || /^\s*javascript:/i.test(value)
                        )
                    ).length
            );

        expect(dangerous).toBe(0);
    });
}
