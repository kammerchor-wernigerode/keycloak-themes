import { test, expect } from "@playwright/test";

const member = { email: "clara@kammerchor-wernigerode.example", password: "clara" };

test("serves the one-time code setup without the username", async ({ page, baseURL }) => {
    const query = new URLSearchParams({
        client_id: "account",
        response_type: "code",
        scope: "openid",
        redirect_uri: `${baseURL}/realms/kcw/account/`,
        kc_action: "CONFIGURE_TOTP"
    });
    await page.goto(`/realms/kcw/protocol/openid-connect/auth?${query}`);
    await page.locator("#username").fill(member.email);
    await page.locator("#password").fill(member.password);
    const [response] = await Promise.all([
        page.waitForResponse(
            response =>
                response.url().includes("login-actions/required-action") && response.ok()
        ),
        page.locator("#kc-login").click()
    ]);

    await expect(page.locator("#kc-totp-secret-qr-code")).toBeVisible();
    expect(await response.text()).not.toContain(member.email);
    expect(await page.content()).not.toContain(member.email);
});
