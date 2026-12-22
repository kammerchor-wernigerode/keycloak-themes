import { test, expect } from "@playwright/test";

const accountPath = "/realms/kcw/account/";
const member = {
    username: "lena@kammerchor-wernigerode.example",
    password: "lena",
    privateEmail: "lena.privat@example.org"
};

for (const locale of ["de", "en"]) {
    test(`serves the update-password page in ${locale} without any address of the member`, async ({
        page
    }) => {
        await page.goto(accountPath);
        await page.locator(`#kc-locale a[href*='kc_locale=${locale}']`).click();
        await page.locator("#username").fill(member.username);
        await page.locator("#password").fill(member.password);
        const [response] = await Promise.all([
            page.waitForResponse(
                response =>
                    response.url().includes("login-actions/required-action") &&
                    response.ok()
            ),
            page.locator("#kc-login").click()
        ]);

        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.locator("#password-new")).toBeVisible();
        for (const html of [await response.text(), await page.content()]) {
            expect(html).not.toContain(member.username);
            expect(html).not.toContain(member.privateEmail);
        }
    });
}
