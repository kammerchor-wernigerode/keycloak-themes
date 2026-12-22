import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { keycloakify } from "keycloakify/vite-plugin";

const wrapperId = fileURLToPath(new URL("./src/lib/kcSanitize.ts", import.meta.url));
const wrapperSuffix = "/src/lib/kcSanitize.ts";
const keycloakifySuffix = "/keycloakify/lib/kcSanitize/index.js";

if (
    !existsSync(
        fileURLToPath(new URL("./node_modules" + keycloakifySuffix, import.meta.url))
    )
) {
    throw new Error(
        "keycloakify's kcSanitize is not where harden-kcsanitize expects it. A keycloakify update moved it, so the hardening would silently stop. Update vite.config.ts."
    );
}

/**
 * Routes every `kcSanitize` import, from the theme and from the bundled
 * Keycloakify pages alike, through the hardened wrapper in `src/lib/kcSanitize`.
 * The theme uses the bare specifier and the bundled pages use relative paths,
 * so the redirect matches the resolved file rather than the specifier. The
 * wrapper's own import of the original is left untouched.
 */
const hardenKcSanitize: Plugin = {
    name: "harden-kcsanitize",
    enforce: "pre",
    async resolveId(source, importer, options) {
        if (!source.includes("kcSanitize")) return null;
        if (importer && importer.replace(/\\/g, "/").endsWith(wrapperSuffix)) return null;
        const resolved = await this.resolve(source, importer, {
            ...options,
            skipSelf: true
        });
        return resolved && resolved.id.replace(/\\/g, "/").endsWith(keycloakifySuffix)
            ? wrapperId
            : null;
    }
};

export default defineConfig({
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    plugins: [
        hardenKcSanitize,
        react(),
        tailwindcss(),
        keycloakify({
            themeName: "kcw",
            accountThemeImplementation: "Multi-Page",
            kcContextExclusionsFtl: `
                <#if xKeycloakify.pageId == "login-verify-email.ftl" && (
                    (key == "verifyEmail" && areSamePath(path, [])) ||
                    (["email", "username", "attributes"]?seq_contains(key) && areSamePath(path, ["user"]))
                )>
                    <#continue>
                </#if>
                <#if xKeycloakify.pageId == "login-update-password.ftl" && key == "username" && areSamePath(path, [])>
                    <#continue>
                </#if>
                <#if xKeycloakify.pageId == "login-config-totp.ftl" && key == "username" && areSamePath(path, ["totp"])>
                    <#continue>
                </#if>`,
            keycloakVersionTargets: {
                "21-and-below": false,
                "23": false,
                "24": false,
                "25": false,
                "26.0-to-26.1": false,
                "26.2-and-above": "kcw-keycloak-theme.jar"
            }
        })
    ]
});
