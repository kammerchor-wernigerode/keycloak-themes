import { createGetKcContextMock } from "keycloakify/account/KcContext";
import type { KcContextExtension, KcContextExtensionPerPage } from "./KcContext";
import { themeNames, kcEnvDefaults } from "../kc.gen";

const kcContextExtension: KcContextExtension = {
    themeName: themeNames[0],
    properties: { ...kcEnvDefaults }
};
const kcContextExtensionPerPage: KcContextExtensionPerPage = {};

export const { getKcContextMock } = createGetKcContextMock({
    kcContextExtension,
    kcContextExtensionPerPage,
    overrides: {},
    overridesPerPage: {
        "applications.ftl": {
            stateChecker: "",
            applications: {
                applications: [
                    {
                        realmRolesAvailable: [
                            {
                                name: "offline_access",
                                description: "${role_offline-access}"
                            }
                        ],
                        resourceRolesAvailable: {},
                        additionalGrants: [],
                        clientScopesGranted: ["profile", "email"],
                        effectiveUrl: "#",
                        client: {
                            clientId: "account-console",
                            name: "${client_account-console}",
                            consentRequired: true
                        }
                    }
                ]
            }
        }
    }
});
