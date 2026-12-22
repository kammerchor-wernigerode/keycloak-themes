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
                    },
                    {
                        realmRolesAvailable: [],
                        resourceRolesAvailable: {},
                        additionalGrants: [],
                        clientScopesGranted: [],
                        client: {
                            clientId: "security-admin-console",
                            name: "${client_security-admin-console}",
                            consentRequired: false
                        }
                    }
                ]
            }
        },
        "sessions.ftl": {
            sessions: {
                sessions: [
                    {
                        ipAddress: "203.0.113.24",
                        started: "12.03.2026, 18:04:11",
                        lastAccess: "12.03.2026, 19:32:47",
                        expires: "13.03.2026, 04:04:11",
                        clients: ["account-console", "security-admin-console"],
                        id: "f8951177-817d-4a70-9c02-86d3c170fe51"
                    },
                    {
                        ipAddress: "2001:db8::8a2e:370:7334",
                        started: "11.03.2026, 08:15:30",
                        lastAccess: "12.03.2026, 07:41:02",
                        expires: "12.03.2026, 18:15:30",
                        clients: ["account-console"],
                        id: "0c5d8b1e-3f0a-4c55-9a39-5f1f6d2f7c10"
                    }
                ]
            }
        }
    }
});
