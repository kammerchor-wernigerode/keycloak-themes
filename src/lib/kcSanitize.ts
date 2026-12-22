import { kcSanitize as applyKeycloakPolicy } from "keycloakify/lib/kcSanitize/index";
import { DOMPurify } from "keycloakify/tools/vendor/dompurify";

/**
 * Sanitizes server-provided HTML before it is written with
 * `dangerouslySetInnerHTML`.
 *
 * Keycloakify's `kcSanitize` reimplements Keycloak's allow-list policy in
 * TypeScript and is weaker than the server-side original in several ways, see
 * keycloakify#1083. A second pass through DOMPurify in its default
 * configuration walks the finished output once more and drops disallowed
 * attributes and script URLs that the policy pass left in place. `target` is
 * kept, because Keycloak's policy allows it on links and the default pass would
 * otherwise remove it.
 *
 * The `harden-kcsanitize` plugin in `vite.config.ts` routes the theme and every
 * bundled Keycloakify page through this function.
 */
export function kcSanitize(html: string): string {
    const policySanitized = applyKeycloakPolicy(html);
    DOMPurify.removeAllHooks();
    DOMPurify.clearConfig();
    return DOMPurify.sanitize(policySanitized, { ADD_ATTR: ["target"] });
}
