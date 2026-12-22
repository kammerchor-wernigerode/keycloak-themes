const attemptedUsername = {
    auth: {
        showUsername: true,
        showResetCredentials: false,
        showTryAnotherWayLink: true,
        attemptedUsername: "anna.weber@example.de"
    }
};

function fieldErrors(errors: Record<string, string>) {
    const get = (field: string) => errors[field] ?? "";
    return {
        get,
        exists: (field: string) => get(field) !== "",
        existsError: (...fields: string[]) => fields.some(field => get(field) !== ""),
        getFirstError: (...fields: string[]) => fields.map(get).find(Boolean) ?? "",
        printIfExists: (field: string, text: string) =>
            get(field) === "" ? undefined : text
    };
}

export const mockStates: Record<string, object> = {
    default: {},
    configured: {
        totp: { enabled: true, otpCredentials: [{ id: "1", userLabel: "Smartphone" }] }
    },
    "two-devices": {
        totp: {
            enabled: true,
            otpCredentials: [
                { id: "3f1c9a52-7d0e-4b8a-9c41-6e2f5a7b8d10", userLabel: "Smartphone" },
                { id: "b82e4d67-15fa-4c39-8e07-d94a3c6f1b25", userLabel: "Tablet" }
            ]
        }
    },
    empty: {
        sessions: { sessions: [] },
        applications: { applications: [] },
        log: { events: [] }
    },
    "long-values": {
        sessions: {
            sessions: [
                {
                    ipAddress: "2001:0db8:85a3:08d3:1319:8a2e:0370:7344",
                    started: "2026-03-12T18:04:11Z",
                    lastAccess: "2026-03-12T19:32:47Z",
                    expires: "2026-03-13T04:04:11Z",
                    clients: ["security-admin-console"]
                }
            ]
        },
        log: {
            events: [
                {
                    date: "2026-03-12T18:04:11",
                    event: "LOGIN",
                    ipAddress: "2001:0db8:85a3:08d3:1319:8a2e:0370:7344",
                    client: "security-admin-console",
                    details: [
                        {
                            key: "redirect_uri",
                            value: "https://sso.example.org/realms/kcw/account/sessions?referrer=mitgliederbereich"
                        }
                    ]
                }
            ]
        }
    },
    error: {
        message: { type: "error", summary: "Ungültiger Benutzername oder Passwort." },
        messagesPerField: fieldErrors({
            username: "Ungültiger Benutzername oder Passwort.",
            password: "Ungültiger Benutzername oder Passwort."
        })
    },
    "field-error": {
        login: { username: "anna.weber@example.de" },
        message: { type: "error", summary: "Ungültiger Code." },
        messagesPerField: fieldErrors({
            totp: "Ungültiger One-time Code.",
            firstName: "Vorname eingeben.",
            "password-confirm": "Passwörter sind nicht identisch."
        })
    },
    checkboxes: {
        termsAcceptanceRequired: true,
        profile: {
            attributesByName: {
                stimmlage: {
                    name: "stimmlage",
                    displayName: "Stimmlage",
                    required: false,
                    readOnly: false,
                    annotations: { inputType: "multiselect-checkboxes" },
                    validators: { options: { options: ["Sopran", "Alt", "Tenor"] } }
                }
            }
        }
    },
    passkey: {
        enableWebAuthnConditionalUI: true
    },
    username: attemptedUsername,
    "one-device": {
        ...attemptedUsername,
        otpLogin: { userOtpCredentials: [{ id: "iphone", userLabel: "iPhone" }] }
    },
    devices: {
        ...attemptedUsername,
        otpLogin: {
            userOtpCredentials: [
                { id: "iphone", userLabel: "iPhone" },
                { id: "pixel", userLabel: "Pixel 8" }
            ],
            selectedCredentialId: "iphone"
        }
    },
    passkeys: {
        ...attemptedUsername,
        shouldDisplayAuthenticators: true,
        authenticators: {
            authenticators: [
                {
                    credentialId: "iphone",
                    label: "iPhone",
                    createdAt: "12.03.2026",
                    transports: {
                        iconClass: "kcWebAuthnInternal",
                        displayNameProperties: ["internal", "bluetooth"]
                    }
                },
                {
                    credentialId: "yubikey",
                    label: "YubiKey",
                    createdAt: "04.09.2025",
                    transports: {
                        iconClass: "kcWebAuthnUSB",
                        displayNameProperties: ["usb", "nfc"]
                    }
                }
            ]
        }
    },
    expired: {
        message: {
            type: "error",
            summary: "Zeitüberschreitung bei der Anmeldung. Erneut anmelden."
        }
    },
    info: {
        message: { type: "info", summary: "Abgemeldet." }
    },
    success: {
        message: {
            type: "success",
            summary: "In Kürze wird eine E-Mail mit weiteren Instruktionen versendet."
        }
    },
    warning: {
        message: {
            type: "warning",
            summary:
                "Zum Aktivieren des Benutzerkontos muss eine Mehrfachauthentifizierung eingerichtet werden."
        }
    },
    "unsafe-message": {
        message: { type: "error", summary: '<img src="javascript:alert(1)"> kaputt' }
    }
};
