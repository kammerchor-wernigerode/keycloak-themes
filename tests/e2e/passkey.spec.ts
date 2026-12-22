import { test, expect, type Page } from "@playwright/test";

const member = { email: "clara@kammerchor-wernigerode.example", password: "clara" };
const accountPath = "/realms/kcw/account/";
const registerPasskeyUrl = (baseURL: string) =>
    `${baseURL}/realms/kcw/protocol/openid-connect/auth?client_id=account&response_type=code&scope=openid` +
    `&redirect_uri=${encodeURIComponent(baseURL + accountPath)}&kc_action=webauthn-register-passwordless`;

async function addVirtualAuthenticator(page: Page) {
    const devtools = await page.context().newCDPSession(page);
    await devtools.send("WebAuthn.enable");
    await devtools.send("WebAuthn.addVirtualAuthenticator", {
        options: {
            protocol: "ctap2",
            transport: "internal",
            hasResidentKey: true,
            hasUserVerification: true,
            isUserVerified: true,
            automaticPresenceSimulation: true
        }
    });
}

test("registers a passkey that signs the member in again without a password", async ({
    page,
    baseURL
}) => {
    await addVirtualAuthenticator(page);
    page.on("dialog", dialog => dialog.accept(`Playwright ${Date.now()}`));
    await page.goto(registerPasskeyUrl(baseURL!));
    await page.locator("#username").fill(member.email);
    await page.locator("#password").fill(member.password);
    await page.locator("#kc-login").click();
    await page.waitForLoadState("networkidle");
    await page.locator("#authenticateWebAuthnButton").click();
    await page.waitForURL(url => url.href.startsWith(`${baseURL}${accountPath}`));

    await page.goto(accountPath);
    await page.locator("[data-kc-msg='doSignOut']").click();

    await expect(page.locator("#email")).toHaveValue(member.email);
});
