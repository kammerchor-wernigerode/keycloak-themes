import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { keycloakify } from "keycloakify/vite-plugin";

export default defineConfig({
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    plugins: [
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
