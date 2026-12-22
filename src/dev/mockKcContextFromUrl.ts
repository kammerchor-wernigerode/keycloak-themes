import type { KcContext } from "../kc.gen";

/**
 * Builds a mocked Keycloak context from the query string of the dev server URL.
 *
 * `?theme=account&page=password.ftl&locale=en&state=error` selects theme type,
 * page, language and a named state from `mockStates`.
 */
export async function mockKcContextFromUrl(url: URL): Promise<KcContext> {
    const { mockStates } = await import("./mockStates");
    const theme = url.searchParams.get("theme") === "account" ? "account" : "login";
    const pageId =
        url.searchParams.get("page") ?? (theme === "login" ? "login.ftl" : "account.ftl");
    const locale = url.searchParams.get("locale") ?? "de";
    const state = url.searchParams.get("state") ?? "default";
    const overrides = {
        ...mockStates[state],
        locale: { currentLanguageTag: locale, supported: realmLanguages(url) }
    };
    const { getKcContextMock } =
        theme === "login"
            ? await import("../login/KcContextMock")
            : await import("../account/KcContextMock");

    return (getKcContextMock as (params: object) => KcContext)({ pageId, overrides });
}

function realmLanguages(url: URL) {
    return [
        { languageTag: "de", label: "Deutsch" },
        { languageTag: "en", label: "English" }
    ].map(language => ({ ...language, url: withLocale(url, language.languageTag) }));
}

function withLocale(url: URL, languageTag: string) {
    const localized = new URL(url);
    localized.searchParams.set("locale", languageTag);
    return localized.href;
}
