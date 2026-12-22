# Keycloak theme of Kammerchor Wernigerode

A [Keycloakify](https://github.com/keycloakify/keycloakify) theme for the choir's single sign-on. It styles the login pages, the account pages and the e-mails of Keycloak 26.2 and later. German is the default language, English is the second one.

## Install the theme

1. Download `kcw-keycloak-theme.jar` from the latest [release](https://github.com/kammerchor-wernigerode/keycloak-themes/releases).
2. Put the file into the `providers` directory of Keycloak and restart Keycloak.
3. In the realm settings choose `kcw` as login theme, account theme and e-mail theme.

Each release also carries a CycloneDX SBOM. It lists every third-party component inside the JAR. Verify the build provenance of a download with the GitHub CLI.

```shell
gh attestation verify kcw-keycloak-theme.jar --repo kammerchor-wernigerode/keycloak-themes
```

## Develop

You need Node 26, Java 21, Maven and Docker. `nix develop` provides the first three. Without Nix, install them any other way.

```shell
npm ci
npx playwright install chromium
npm run dev
```

The dev server shows Keycloak pages with mocked data. Pick a page with query parameters, for example `http://localhost:5173/?page=login-otp.ftl&locale=en` or `http://localhost:5173/?theme=account&page=password.ftl`.

## Run in a real Keycloak

```shell
npm run build-keycloak-theme
docker compose up --wait
```

Keycloak listens on <http://localhost:8080> and imports the realm `kcw` with the theme enabled. Mailpit collects all e-mails on <http://localhost:8025>. Set `KEYCLOAK_PORT` or `MAILPIT_PORT` if a port is taken.

| User                                    | Password | Notes                                                                                                       |
| --------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| `clara@kammerchor-wernigerode.example`  | `clara`  | Signs in with a password                                                                                    |
| `robert@kammerchor-wernigerode.example` | `robert` | Also needs a one-time code. Add the Base32 secret `NNRXOLLEMV3C25DPORYC243FMNZGK5A` to an authenticator app |
| `paula@kammerchor-wernigerode.example`  | `paula`  | Has to verify a private e-mail address after sign-in                                                        |
| `lena@kammerchor-wernigerode.example`   | `lena`   | Has to set a new password after sign-in                                                                     |
| `admin`                                 | `admin`  | Keycloak administrator of the `master` realm                                                                |

After a change to the theme, rebuild the JAR and run `docker compose restart keycloak`. After a change to the realm, or to reset the test users, run `docker compose up --force-recreate --wait`.

## Test

| Command              | What it checks                                                                                                                                                                                                                                                                                               |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm test`           | Licence check and SBOM logic, German texts, one-time code helper                                                                                                                                                                                                                                             |
| `npm run test:pages` | The mocked pages listed in `tests/pages/pages.spec.ts` in German and English: no script errors, no axe violations, no sideways scrolling at 320 px. The tables of the account pages break no word, stay inside the card and keep their table roles. On Linux it also compares screenshots with the baselines |
| `npm run test:e2e`   | Sign-in, wrong password, one-time code, passkey, language switch, account page, reset e-mail and no address on the verify-email, update-password and one-time code setup pages against the running Keycloak                                                                                                  |

`npm run test:e2e` reads `KEYCLOAK_URL` and `MAILPIT_URL` if Keycloak and Mailpit do not use the default ports. Keycloak accepts a one-time code only once and delays a second reset e-mail to the same user, so wait 30 seconds before you run the suite again.

The screenshot comparison tolerates 2 % differing pixels. It catches a broken layout, not a shifted pixel. Baselines are rendered on Linux, so on macOS the comparison is skipped. After an intended visual change run `npm run test:pages:update`. It renders new baselines in the Playwright Docker image.

## Update dependencies

Dependabot opens grouped pull requests once a week and waits seven days after a release before it proposes a version. CI builds the theme, runs all tests above including the screenshot comparison, audits the dependencies and checks their licences. A green pull request is safe to merge.

A pull request that updates Playwright can shift screenshots by more than the tolerance, because Playwright ships a new browser. In that case run `npm run test:pages:update` on the branch and commit the result.

Keycloakify copies Java code, fonts, stylesheets and scripts into the JAR that npm does not know about. `bundled-components.json` lists them for the Keycloakify version it names. A pull request that updates Keycloakify therefore fails in CI until someone has reviewed the list:

1. Compare the bundled files of both versions, for example `npm diff --diff=keycloakify@11.16.6 --diff=keycloakify@11.16.7 --diff-name-only`. Look at `res/`, `tools/vendor/`, `src/*/i18n/messages_defaultSet/` and `src/bin/keycloakify/buildJars/`.
2. Find the source of `res/` and of the texts. The file `scripts/shared/constants.ts` in the Keycloakify repository pins two repositories to commits. Their file `scripts/shared/downloadKeycloakDefaultTheme.overridable.ts` names the Keycloak version.
3. Correct the versions and licences in `bundled-components.json` and set `keycloakify` to the new version.

The CI job `build` also fails if the JAR contains a Maven artifact that the list lacks.

## Release

Start the workflow "Release" on GitHub and enter the version, for example `2.1.0`. The workflow runs CI, builds the JAR with that version, attests its provenance and publishes a release with generated notes, the JAR and the SBOM.

## Licence

GPL-3.0-only. The fonts Figtree and Newsreader are licensed under the SIL Open Font License 1.1.
