import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { totp } from "./totp";

const mailpitUrl = process.env.MAILPIT_URL ?? "http://localhost:8025";
const member = { email: "clara@kammerchor-wernigerode.example", password: "clara" };
const memberWithOneTimeCode = {
    email: "robert@kammerchor-wernigerode.example",
    password: "robert",
    totpSecret: "kcw-dev-totp-secret"
};
const accountPath = "/realms/kcw/account/";

async function accessibilityViolations(page: Page) {
    const { violations } = await new AxeBuilder({ page })
        .disableRules(["tabindex"])
        .analyze();
    return violations.map(({ id, nodes }) => `${id}: ${nodes[0].target}`);
}

async function signIn(page: Page, password: string, email = member.email) {
    await page.goto(accountPath);
    await page.locator("#username").fill(email);
    await page.locator("#password").fill(password);
    await page.locator("#kc-login").click();
}

test("greets members in German by default and has no accessibility violations", async ({
    page
}) => {
    await page.goto(accountPath);

    await expect(page.locator("html")).toHaveAttribute("lang", "de");
    await expect(page.locator("#kc-login")).toBeVisible();
    expect(await accessibilityViolations(page)).toEqual([]);
});

test("switches to English on request", async ({ page }) => {
    await page.goto(accountPath);
    await page.locator("#kc-locale a[href*='kc_locale=en']").click();

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("explains a wrong password next to the field", async ({ page }) => {
    await signIn(page, "wrong");

    await expect(page.locator("#input-error")).toBeVisible();
    await expect(page.locator("#username")).toHaveAttribute("aria-invalid", "true");
});

test("signs a member in to the account page and out again", async ({ page }) => {
    await signIn(page, member.password);

    await expect(page).toHaveURL(new RegExp(accountPath));
    await expect(page.locator("#email")).toHaveValue(member.email);
    expect(await accessibilityViolations(page)).toEqual([]);

    await page.locator("[data-kc-msg='doSignOut']").click();
    await expect(page.locator("#kc-login")).toBeVisible();
});

test("asks for a one-time code and rejects a wrong one before accepting the right one", async ({
    page
}) => {
    await signIn(page, memberWithOneTimeCode.password, memberWithOneTimeCode.email);

    await expect(page.locator("#otp")).toBeVisible();
    expect(await accessibilityViolations(page)).toEqual([]);
    await page.locator("#otp").fill("000000");
    await page.locator("#kc-login").click();
    await expect(page.locator("#input-error-otp-code")).toBeVisible();

    await page.locator("#otp").fill(totp(memberWithOneTimeCode.totpSecret));
    await page.locator("#kc-login").click();
    await expect(page.locator("#email")).toHaveValue(memberWithOneTimeCode.email);
});

test("sends a German reset mail whose link lets the member set a new password", async ({
    page,
    request
}) => {
    const membersMail = `${mailpitUrl}/api/v1/search?query=${encodeURIComponent(`to:${member.email}`)}`;
    await request.delete(`${mailpitUrl}/api/v1/messages`);
    await page.goto(accountPath);
    await page.locator("a[href*='reset-credentials']").click();
    await page.locator("#username").fill(member.email);
    await page.locator("input[type='submit'], button[type='submit']").click();

    const mail = await expect
        .poll(async () => {
            const inbox = await (await request.get(membersMail)).json();
            return inbox.messages[0];
        })
        .toBeTruthy()
        .then(async () => {
            const inbox = await (await request.get(membersMail)).json();
            return (
                await request.get(`${mailpitUrl}/api/v1/message/${inbox.messages[0].ID}`)
            ).json();
        });
    expect(mail.Subject).toBe("Passwort zurücksetzen");
    const resetLink = /href="([^"]*action-token[^"]*)"/
        .exec(mail.HTML)![1]
        .replaceAll("&amp;", "&");

    await page.goto(resetLink);
    await expect(page.locator("#password-new")).toBeVisible();
    expect(await page.content()).not.toContain(member.email);

    await page.locator("#password-new").fill(member.password);
    await page.locator("#password-confirm").fill(member.password);
    await page.locator("#kc-passwd-update-form input[type='submit']").click();
    await expect(page.locator("#email")).toHaveValue(member.email);
});
