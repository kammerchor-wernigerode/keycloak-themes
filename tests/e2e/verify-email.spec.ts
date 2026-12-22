import { test, expect } from "@playwright/test";

const accountPath = "/realms/kcw/account/";
const member = {
    username: "paula@kammerchor-wernigerode.example",
    password: "paula",
    privateEmail: "paula.privat@example.org"
};

for (const locale of ["de", "en"]) {
    test(`serves the verify-email page in ${locale} without the address on file`, async ({
        page
    }) => {
        await page.goto(accountPath);
        await page.locator(`#kc-locale a[href*='kc_locale=${locale}']`).click();
        await page.locator("#username").fill(member.username);
        await page.locator("#password").fill(member.password);
        const [response] = await Promise.all([
            page.waitForResponse(response =>
                response.url().includes("login-actions/required-action")
            ),
            page.locator("#kc-login").click()
        ]);

        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.locator("#kc-content-wrapper")).toContainText(/\S/);
        expect(await response.text()).not.toContain(member.privateEmail);
        expect(await page.content()).not.toContain(member.privateEmail);
    });
}
