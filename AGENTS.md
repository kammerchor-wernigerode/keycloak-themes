# Agent instructions

This repository holds the Keycloak theme of Kammerchor Wernigerode. Keycloakify builds it into one JAR with a login theme, an account theme and an e-mail theme, all named `kcw`.

## Commands

Use Node 26 and run `npm ci` first. `.npmrc` disables install scripts, so `npm ci` never runs code from dependencies. Playwright needs its browser once: `npx playwright install chromium`.

| Command                        | Purpose                                                            |
| ------------------------------ | ------------------------------------------------------------------ |
| `npm run dev`                  | Vite dev server with mocked Keycloak pages                         |
| `npm run harness`              | Production-like build of the mocked pages on port 4173             |
| `npm run build-keycloak-theme` | Build `dist_keycloak/kcw-keycloak-theme.jar`, needs Java and Maven |
| `npm run lint`                 | Oxlint and Oxfmt check                                             |
| `npm run knip`                 | Report unused files, exports and dependencies                      |
| `npm test`                     | Unit tests with the Node test runner                               |
| `npm run test:pages`           | Playwright checks of every mocked page                             |
| `npm run test:pages:update`    | Re-render the visual baselines in Docker                           |
| `npm run test:e2e`             | Playwright against a running Keycloak, see README                  |
| `npm run --silent sbom`        | Print the SBOM of the JAR, see `bundled-components.json`           |
| `npm run licenses`             | Check the licences in that SBOM against `license-policy.json`      |

Mocked pages take query parameters: `?page=login-otp.ftl`, `?theme=account&page=password.ftl`, `&locale=en`, `&state=error`. Named states live in `src/dev/mockStates.ts`.

## Layout

- `src/login/Template.tsx` and `src/account/Template.tsx` render the page frame of each theme.
- `src/index.css` lays out every row of an account table as a grid. `src/account/labelTableCells.ts` gives these tables explicit ARIA roles, because the grid drops their native semantics. If a table has one heading per column, it also copies each heading to its cells, and the heading row is visually hidden.
- `src/components/fitLongestWord.ts` measures the longest word in a title. `src/index.css` shrinks the font size of the title down to `--title-size-min` until that word fits on one line.
- `src/login/KcPage.tsx` and `src/account/KcPage.tsx` map Keycloak's class keys to Tailwind classes. Keycloakify's own page components render every page that is not listed there by name.
- `src/components/ui/` holds the class names of the form elements and the card as well as the `Alert` component. They follow shadcn/ui naming.
- `src/index.css` defines the design tokens for light and dark as CSS custom properties.
- `src/login/i18n.ts` and `src/account/i18n.ts` override German texts. The overrides must stay an object literal inside the call to `withCustomTranslations`. Keycloakify reads that literal at build time and writes it into the JAR for texts Keycloak renders on the server. `src/email/messages/messages_de_override.properties` overrides e-mail texts.
- `src/email/html/template.ftl` is the layout of every e-mail. Keycloakify manages the other files under `src/email/` and Git ignores them.
- `dev/realm/kcw-realm.json` is the realm of the local Keycloak.

## Rules

- Do not copy a Keycloakify page component into `src/` to restyle it. Change the class map or `src/index.css`. Each copied page has to be kept in step with Keycloak by hand.
- The theme shows only text that Keycloak renders. Add no greetings, taglines or explanatory sentences.
- German texts address nobody. They use neither "Du" nor "Sie". A unit test enforces this for the overrides and for every Keycloak default.
- German texts keep Keycloak's own terms. The one exception is "App" in place of "Applikation".
- English texts are Keycloak's defaults. Do not override them, except `emailVerifyInstruction1`, which names no address.
- The verify-email page names no address, neither in its text nor in the `kcContext` of the generated HTML. `kcContextExclusionsFtl` in `vite.config.ts` drops `verifyEmail`, `user.email`, `user.username` and `user.attributes` on that page. The username holds the address when the realm uses the e-mail as username. `tests/e2e/verify-email.spec.ts` checks the served HTML against a real Keycloak.
- The update-password page names no address either. `kcContextExclusionsFtl` drops the top-level `username` there, the only field in which Keycloak passes an address to that page. `tests/e2e/update-password.spec.ts` checks the served HTML.
- The page `login-config-totp.ftl` carries no `totp.username`. The QR code still holds the username, because Keycloak renders it on the server. `tests/e2e/totp-setup.spec.ts` checks the served HTML.
- Three pages keep the address on purpose. `login-update-profile.ftl` and `update-email.ftl` exist to edit it. `webauthn-register.ftl` needs the username, because the browser names the passkey after it.
- The text `emailVerifyInstruction1` is overridden for German and English only, which are the locales of the realm. A realm that enables another locale shows the English sentence, because Keycloakify applies the `en` override to every locale without its own. Add an override for that locale first. A unit test fails when the dev realm enables a locale without one.
- Every page listed in `tests/pages/pages.spec.ts` must pass axe without violations in German and English. Two rules are switched off there, because Keycloak's own markup breaks them: positive `tabindex` values and skipped heading levels. Add a page to that list when you style it.
- A change that alters the look of a page needs new baselines from `npm run test:pages:update`. Commit them with the change.
- GitHub Actions are pinned to commit SHAs. Keep the version comment next to each SHA.
- `bundled-components.json` lists what Keycloakify copies into the JAR without npm knowing. Change its `keycloakify` version only after the review that README describes under "Update dependencies". `buildTools` names the dev dependencies that write their own code into the bundle.
- New runtime dependencies need a licence listed in `license-policy.json`. Add an exception there by package name only with a reason in the commit message.
