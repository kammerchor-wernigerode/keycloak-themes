import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");
const parseProperties = text =>
    Object.fromEntries(
        text
            .split("\n")
            .filter(line => line.includes("=") && !line.startsWith("#"))
            .map(line => [
                line.slice(0, line.indexOf("=")),
                line.slice(line.indexOf("=") + 1)
            ])
    );
const placeholdersOf = text =>
    [...text.matchAll(/\{\d+\}/g)].map(match => match[0]).sort();

const translationsOf = theme => {
    const [, translations] = /\.withCustomTranslations\(([\s\S]*?)\)\s*\.build\(\)/.exec(
        read(`src/${theme}/i18n.ts`)
    );
    return new Function(`return (${translations})`)();
};

const loginTranslations = translationsOf("login");
const overrides = {
    login: loginTranslations.de,
    account: translationsOf("account").de,
    email: parseProperties(read("src/email/messages/messages_de_override.properties"))
};
const addressWords =
    /(?<![\p{L}-])(Du|Dein\p{L}*|Dir|Dich|Sie|Ihr\p{L}*|Ihnen)(?![\p{L}-])/u;

for (const [theme, messages] of Object.entries(overrides)) {
    test(`German ${theme} texts address nobody`, () => {
        const offending = Object.entries(messages).filter(([, text]) =>
            addressWords.test(text)
        );
        assert.deepEqual(offending, []);
    });
}

const keycloakDefaultsOf = theme => {
    const source = read(
        `node_modules/keycloakify/src/${theme}/i18n/messages_defaultSet/de.ts`
    );
    const literal = source.slice(source.indexOf("{"), source.lastIndexOf("}") + 1);
    return new Function(`return (${literal})`)();
};

for (const theme of ["login", "account"]) {
    const defaults = keycloakDefaultsOf(theme);

    test(`German ${theme} overrides only replace keys Keycloak defines`, () => {
        const unknown = Object.keys(overrides[theme]).filter(key => !(key in defaults));
        assert.deepEqual(unknown, []);
    });

    test(`every German ${theme} default that addresses the reader has an override`, () => {
        const missing = Object.keys(defaults).filter(
            key => addressWords.test(defaults[key]) && !(key in overrides[theme])
        );
        assert.deepEqual(missing, []);
    });
}

test("German e-mail overrides keep the placeholders of the original", () => {
    const originals = parseProperties(
        read(
            "node_modules/@keycloakify/email-native/keycloak-theme/email/messages/messages_de.properties"
        )
    );
    const mismatched = Object.entries(overrides.email).filter(
        ([key, text]) =>
            placeholdersOf(text).join() !== placeholdersOf(originals[key] ?? "").join()
    );
    assert.deepEqual(mismatched, []);
});

test("every locale of the dev realm has its own verify-email instruction", () => {
    const { supportedLocales, defaultLocale } = JSON.parse(
        read("dev/realm/kcw-realm.json")
    );
    const unfit = [...supportedLocales, defaultLocale].filter(locale => {
        const text = loginTranslations[locale]?.emailVerifyInstruction1;
        return !text || placeholdersOf(text).length > 0;
    });
    assert.deepEqual(unfit, []);
});
