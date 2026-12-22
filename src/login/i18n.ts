import { i18nBuilder } from "keycloakify/login";
import type { ThemeName } from "../kc.gen";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { useI18n, ofTypeI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        de: {
            deletingAccountForbidden:
                "Nicht genügend Berechtigungen, um das eigene Konto zu löschen. Einen Administrator kontaktieren.",
            bypassKerberosDetail:
                "Entweder besteht keine Anmeldung mit Kerberos, oder der Browser ist nicht für eine Anmeldung mit Kerberos konfiguriert. Auf Weiter klicken, um sich auf andere Art anzumelden",
            kerberosNotSetUp:
                "Kerberos ist nicht konfiguriert. Eine Anmeldung damit ist nicht möglich.",
            loginAccountTitle: "Anmelden",
            loginTimeout: "Die Anmeldung hat zu lange gedauert. Erneut versuchen.",
            oauthGrantInformation:
                "Vertrauenswürdigkeit von {0} prüfen und nachlesen, wie {0} mit den Daten umgeht.",
            oauthGrantReview: "Siehe ",
            emailUpdateConfirmationSent:
                "Eine Bestätigungs-E-Mail wurde an {0} versendet. Den Anweisungen folgen, um die Aktualisierung der E-Mail abzuschließen.",
            termsAcceptanceRequired:
                "Zustimmung zu den Bedingungen und Konditionen erforderlich.",
            deleteCredentialMessage: "{0} löschen?",
            loginTotpIntro:
                "Für den Zugriff auf dieses Konto ist ein One Time Passwort-Generator einzurichten.",
            loginTotpStep1: "Eine der folgenden Apps auf dem Smartphone installieren:",
            loginTotpStep2: "App öffnen und QR-Code scannen:",
            loginTotpStep3:
                "Den von der App generierten One-time Code eingeben und auf Absenden klicken.",
            loginTotpStep3DeviceName:
                "Einen Gerätenamen angeben, um die Verwaltung der OTP-Geräte zu erleichtern.",
            loginTotpManualStep2: "App öffnen und den folgenden Schlüssel eingeben:",
            loginTotpManualStep3:
                "Die folgenden Konfigurationswerte verwenden, falls sie in der App angepasst werden können:",
            loginTotpUnableToScan: "QR-Code nicht scannbar?",
            oauthGrantRequest: "Diese Zugriffsrechte gewähren?",
            verifyOAuth2DeviceUserCode: "Code vom Gerät eingeben und auf Senden klicken",
            oauth2DeviceInvalidUserCodeMessage: "Ungültiger Code. Erneut versuchen.",
            oauth2DeviceExpiredUserCodeMessage:
                "Der Code ist abgelaufen. Das Gerät erneut verbinden.",
            oauth2DeviceVerificationCompleteMessage:
                "Dieses Browser-Fenster kann geschlossen und auf dem Gerät weitergearbeitet werden.",
            oauth2DeviceVerificationFailedMessage:
                "Dieses Browser-Fenster kann geschlossen und die Verbindung des Geräts erneut versucht werden.",
            emailVerifyInstruction1:
                "Eine E-Mail mit Anweisungen zur Überprüfung der E-Mail-Adresse wurde geschickt.",
            emailVerifyInstruction2: "Kein Verifizierungscode in der E-Mail erhalten?",
            emailLinkIdp1:
                "Eine E-Mail mit weiteren Anweisungen zum Verknüpfen des {0} Kontos {1} mit dem {2} Konto wurde versendet.",
            emailLinkIdp2: "Kein Code in der E-Mail erhalten?",
            emailLinkIdp4:
                "Falls die E-Mail bereits in einem anderen Browser verifiziert wurde",
            emailInstruction:
                "Benutzername oder E-Mail-Adresse eingeben und auf Absenden klicken. Danach wird eine E-Mail mit weiteren Instruktionen zugesendet.",
            emailInstructionUsername:
                "Benutzername eingeben und auf Absenden klicken. Danach wird eine E-Mail mit weiteren Instruktionen zugesendet.",
            copyCodeInstruction: "Den folgenden Code kopieren und in die App einfügen:",
            accountDisabledMessage:
                "Das Benutzerkonto ist gesperrt. Den Admin kontaktieren.",
            accountTemporarilyDisabledMessage:
                "Das Benutzerkonto ist temporär gesperrt. Den Admin kontaktieren oder später noch einmal versuchen.",
            expiredCodeMessage: "Zeitüberschreitung bei der Anmeldung. Erneut anmelden.",
            expiredActionMessage:
                "Die Aktion ist nicht mehr gültig. Mit der Anmeldung fortfahren.",
            expiredActionTokenSessionExistsMessage:
                "Die Aktion ist nicht mehr gültig. Noch einmal anfangen.",
            missingFirstNameMessage: "Vorname eingeben.",
            missingLastNameMessage: "Nachname eingeben.",
            missingEmailMessage: "E-Mail-Adresse eingeben.",
            missingUsernameMessage: "Benutzername eingeben.",
            missingPasswordMessage: "Passwort eingeben.",
            missingTotpMessage: "One-time Code eingeben.",
            missingTotpDeviceNameMessage: "Gerätename eingeben.",
            "error-invalid-blank": "Wert angeben.",
            "error-empty": "Wert angeben.",
            "error-user-attribute-required": "Dieses Feld ausfüllen.",
            "error-reset-otp-missing-id": "OTP-Konfiguration auswählen.",
            federatedIdentityExistsMessage:
                "Ein Benutzer mit {0} {1} existiert bereits. Zum Verknüpfen an der Benutzerkontoverwaltung anmelden.",
            federatedIdentityUnavailableMessage:
                "Der mit dem Identitätsanbieter {1} authentifizierte Benutzer {0} ist nicht vorhanden. Den Administrator kontaktieren.",
            federatedIdentityUnmatchedEssentialClaimMessage:
                "Dem vom Identitätsanbieter ausgestellten ID-Token fehlen die passenden Claims. Den Administrator kontaktieren.",
            federatedIdentityConfirmLinkMessage:
                "Ein Benutzer mit {0} {1} existiert bereits. Wie soll fortgefahren werden?",
            configureTotpMessage:
                "Zum Aktivieren des Benutzerkontos muss eine Mehrfachauthentifizierung eingerichtet werden.",
            configureBackupCodesMessage:
                "Zum Aktivieren des Benutzerkontos müssen Backup Codes eingerichtet werden.",
            updateProfileMessage:
                "Das Benutzerkonto muss aktualisiert werden, um es zu aktivieren.",
            updatePasswordMessage:
                "Zum Aktivieren des Benutzerkontos muss das Passwort geändert werden.",
            updateEmailMessage:
                "Zum Aktivieren des Benutzerkontos muss die E-Mail-Adresse aktualisiert werden.",
            resetPasswordMessage: "Das Passwort muss geändert werden.",
            verifyEmailMessage:
                "Zum Aktivieren des Benutzerkontos muss die E-Mail-Adresse verifiziert werden.",
            linkIdpMessage:
                "Zum Verknüpfen des Benutzerkontos mit {0} muss die E-Mail-Adresse verifiziert werden.",
            emailSentMessage:
                "In Kürze wird eine E-Mail mit weiteren Instruktionen versendet.",
            emailSendErrorMessage:
                "Die E-Mail konnte nicht versendet werden. Später noch einmal versuchen.",
            accountUpdatedMessage: "Das Benutzerkonto wurde aktualisiert.",
            accountPasswordUpdatedMessage: "Das Passwort wurde aktualisiert.",
            delegationCompleteMessage:
                "Dieses Browserfenster kann geschlossen und zur Konsolenanwendung zurückgekehrt werden.",
            delegationFailedMessage:
                "Dieses Browserfenster kann geschlossen werden. In der Konsolenanwendung kann die Anmeldung erneut versucht werden.",
            successLogout: "Abgemeldet.",
            invalidCodeMessage: "Ungültiger Code. Erneut über die App anmelden.",
            cookieNotFoundMessage:
                "Cookie konnte nicht gefunden werden. Sicherstellen, dass Cookies im Browser aktiviert sind.",
            identityProviderLinkSuccess:
                "Die E-Mail-Adresse wurde erfolgreich verifiziert. Zum ursprünglichen Browser zurückkehren und dort mit der Anmeldung fortfahren.",
            staleCodeMessage:
                "Diese Seite ist nicht mehr gültig. Zur App zurückkehren und erneut anmelden.",
            emailVerifiedMessage: "Die E-Mail-Adresse wurde erfolgreich verifiziert.",
            emailVerifiedAlreadyMessage: "Die E-Mail-Adresse wurde bereits verifiziert.",
            staleEmailVerificationLink:
                "Der angeklickte Link ist nicht mehr gültig. Eventuell wurde die E-Mail-Adresse bereits verifiziert.",
            confirmAccountLinking:
                "Verknüpfung des Accounts {0} des Identity Provider {1} mit dem eigenen Account bestätigen.",
            confirmExecutionOfActions: "Folgende Aktion(en) ausführen",
            alreadyLoggedIn: "Bereits angemeldet.",
            differentUserAuthenticated:
                "In dieser Session ist bereits der Benutzer '{0}' angemeldet. Zuerst abmelden.",
            brokerLinkingSessionExpired:
                "Broker Account Linking angefordert, die Session ist allerdings nicht mehr gültig.",
            proceedWithAction: "» Hier klicken, um fortzufahren",
            doX509Login: "Anmeldung erfolgt als:",
            "console-update-password":
                "Eine Aktualisierung des Passworts ist erforderlich.",
            "console-verify-email":
                "Die E-Mail-Adresse muss verifiziert werden.  Eine E-Mail mit einem Verifizierungscode wurde an {0} gesendet.  Diesen Code in das untenstehende Eingabefeld eingeben.",
            "saml.post-form.message": "Weiterleitung läuft, bitte warten.",
            "saml.post-form.js-disabled":
                "JavaScript ist deaktiviert. Es wird dringend empfohlen, es zu aktivieren. Zum Fortfahren auf die Schaltfläche unten klicken.",
            "password-help-text": "Anmelden durch Eingabe des Passworts.",
            "auth-username-password-form-help-text":
                "Anmelden durch Eingabe von Benutzername und Passwort.",
            "auth-recovery-authn-code-form-help-text":
                "Wiederherstellungscode aus einer zuvor erstellten Liste eingeben.",
            "auth-recovery-code-info-message":
                "Den angegebenen Wiederherstellungscode eingeben.",
            "recovery-code-config-warning-message":
                "Ausdrucken, herunterladen oder in einen Passwort-Manager kopieren und speichern. Wird diese Einrichtung abgebrochen, werden die Wiederherstellungscodes vom Konto entfernt.",
            "recovery-codes-download-file-header":
                "Diese Wiederherstellungscodes an einem sicheren Ort aufbewahren.",
            "recovery-codes-download-file-description":
                "Wiederherstellungscodes sind einmalig verwendbare Passwörter, mit denen die Anmeldung am Konto möglich ist, wenn kein Zugriff auf den Authentifikator besteht.",
            "webauthn-help-text": "Passkey zur Anmeldung verwenden.",
            "webauthn-passwordless-help-text":
                "Passkey zur kennwortlosen Anmeldung verwenden.",
            "webauthn-unsupported-browser-text":
                "WebAuthn wird von diesem Browser nicht unterstützt. Einen anderen Browser versuchen oder den Administrator kontaktieren.",
            "webauthn-error-registration":
                "Fehler beim Registrieren des Passkeys.<br/> {0}",
            "webauthn-registration-init-label-prompt":
                "Bezeichnung des registrierten Passkeys eingeben",
            "idp-email-verification-help-text":
                "Bestätigung des Benutzerkontos über den Empfang einer E-Mail",
            "idp-username-password-form-help-text":
                "Bestätigung des Benutzerkontos mit Benutzername und Passwort",
            finalDeletionConfirmation:
                "Ein gelöschtes Konto kann nicht wiederhergestellt werden. Zum Behalten des Kontos auf Abbrechen klicken.",
            deletingImplies: "Die Löschung des Kontos bedeutet:",
            errasingData: "Löschen aller Daten",
            "frontchannel-logout.message": "Abmeldung von folgenden Anwendungen",
            logoutConfirmHeader: "Abmelden?",
            readOnlyUsernameMessage:
                "Der Benutzername kann nicht geändert werden, da er schreibgeschützt ist.",
            federatedIdentityConfirmOverrideMessage:
                "Es wird versucht, das Benutzerkonto {0} mit dem {1} Benutzerkonto {2} zu verknüpfen. Es ist jedoch bereits mit einem anderen {3} Benutzerkonto {4} verknüpft. Soll die bestehende Verknüpfung durch das neue Benutzerkonto ersetzt werden?",
            selectAnOption: "Option wählen",
            "organization.select": "Organisation wählen, um fortzufahren:",
            linkIdpActionMessage: "Das Konto mit {0} verknüpfen?",
            "role_view-applications": "Apps ansehen",
            "role_manage-applications": "Apps verwalten",
            backToApplication: "&laquo; Zurück zur App",
            confirmEmailAddressVerification:
                "Bestätigen, dass die E-Mail-Adresse {0} gültig ist."
        },
        // @ts-expect-error A partial English entry keeps Keycloak's defaults instead of falling back to German.
        en: {
            emailVerifyInstruction1:
                "An email with instructions to verify your email address has been sent."
        }
    })
    .build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
