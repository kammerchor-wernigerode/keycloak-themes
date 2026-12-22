import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = [
    { name: "login", query: "page=login.ftl" },
    { name: "login-error", query: "page=login.ftl&state=error" },
    { name: "login-otp", query: "page=login-otp.ftl" },
    { name: "passkey", query: "page=webauthn-authenticate.ftl" },
    { name: "select-authenticator", query: "page=select-authenticator.ftl" },
    { name: "totp-setup", query: "page=login-config-totp.ftl" },
    { name: "reset-password", query: "page=login-reset-password.ftl" },
    { name: "update-password", query: "page=login-update-password.ftl" },
    { name: "register", query: "page=register.ftl" },
    { name: "verify-email", query: "page=login-verify-email.ftl" },
    { name: "logout-confirm", query: "page=logout-confirm.ftl" },
    { name: "error", query: "page=error.ftl" },
    { name: "consent", query: "page=login-oauth-grant.ftl" },
    { name: "recovery-codes", query: "page=login-recovery-authn-code-config.ftl" },
    { name: "account", query: "theme=account&page=account.ftl" },
    { name: "account-password", query: "theme=account&page=password.ftl" },
    { name: "account-totp", query: "theme=account&page=totp.ftl" },
    {
        name: "account-totp-configured",
        query: "theme=account&page=totp.ftl&state=configured"
    },
    { name: "account-sessions", query: "theme=account&page=sessions.ftl" },
    { name: "account-applications", query: "theme=account&page=applications.ftl" },
    { name: "account-log", query: "theme=account&page=log.ftl" }
];
/** Keycloak's own pages set positive tabindex values and skip heading levels. The theme cannot change that markup. */
const keycloakOwnedRules = ["tabindex", "heading-order"];
const views = [
    {
        name: "desktop-light",
        viewport: { width: 1440, height: 900 },
        colorScheme: "light"
    },
    { name: "phone-dark", viewport: { width: 390, height: 844 }, colorScheme: "dark" }
] as const;

async function open(page: Page, query: string) {
    const problems: string[] = [];
    page.on("pageerror", error => problems.push(error.message));
    page.on("console", message => {
        if (message.type() === "error") problems.push(message.text());
    });
    await page.goto(`/?${query}`);
    await expect(page.locator("h1").first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    return problems;
}

test("keeps Keycloak's English texts when English is selected", async ({ page }) => {
    await open(page, "page=login.ftl&locale=en");

    await expect(page.locator("#kc-page-title")).toHaveText("Sign in to your account");
});

for (const locale of ["de", "en"]) {
    test(`verify-email names no address in ${locale}`, async ({ page }) => {
        await open(page, `page=login-verify-email.ftl&locale=${locale}`);

        await expect(page.locator("#kc-content-wrapper")).not.toContainText("@");
    });
}

for (const { name, query } of pages) {
    test.describe(name, () => {
        for (const locale of ["de", "en"]) {
            test(`renders in ${locale} without errors or accessibility violations`, async ({
                page
            }) => {
                const problems = await open(page, `${query}&locale=${locale}`);

                await expect(page.locator("html")).toHaveAttribute("lang", locale);
                const { violations } = await new AxeBuilder({ page })
                    .disableRules(keycloakOwnedRules)
                    .analyze();
                expect(
                    violations.map(({ id, nodes }) => `${id}: ${nodes[0].target}`)
                ).toEqual([]);
                expect(problems).toEqual([]);
            });
        }

        test("fits a 320 px wide screen without sideways scrolling", async ({ page }) => {
            await page.setViewportSize({ width: 320, height: 640 });
            await open(page, query);

            const overflow = await page.evaluate(
                () => document.documentElement.scrollWidth - window.innerWidth
            );
            expect(overflow).toBeLessThanOrEqual(0);
        });

        for (const view of views) {
            test(`looks as approved on ${view.name}`, async ({ page }) => {
                test.skip(
                    process.platform !== "linux",
                    "Baselines are rendered on Linux"
                );
                await page.setViewportSize(view.viewport);
                await page.emulateMedia({ colorScheme: view.colorScheme });
                await open(page, query);

                await expect(page).toHaveScreenshot(`${name}-${view.name}.png`, {
                    fullPage: true
                });
            });
        }
    });
}
