import typescriptEslint from "typescript-eslint";
import reactRefresh from "eslint-plugin-react-refresh";
import reactHooks from "eslint-plugin-react-hooks";
import eslintConfigPrettier from "eslint-config-prettier";
import globals from "globals";
import js from "@eslint/js";

export default typescriptEslint.config(
    js.configs.recommended,
    ...typescriptEslint.configs.recommended,
    eslintConfigPrettier,
    {
        ignores: [
            "dist/**",
            "dist_harness/**",
            "dist_keycloak/**",
            "public/**",
            "playwright-report/**",
            "test-results/**"
        ]
    },
    {
        plugins: {
            "react-refresh": reactRefresh,
            "react-hooks": reactHooks
        },
        languageOptions: {
            globals: { ...globals.browser, ...globals.node }
        },
        rules: {
            ...reactHooks.configs.recommended.rules,
            "react-refresh/only-export-components": [
                "warn",
                { allowConstantExport: true }
            ]
        }
    },
    {
        files: ["src/components/ui/**"],
        rules: { "react-refresh/only-export-components": "off" }
    }
);
