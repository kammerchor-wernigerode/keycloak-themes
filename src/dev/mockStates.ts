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
