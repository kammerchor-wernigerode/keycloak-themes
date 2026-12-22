import { i18nBuilder } from "keycloakify/account";
import type { ThemeName } from "../kc.gen";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { useI18n, ofTypeI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        de: {
            applicationsIntroMessage:
                "App-Berechtigung für den Zugriff auf das Konto verwalten",
            passwordLastUpdateMessage: "Das Passwort wurde aktualisiert am",
            updatePasswordMessageTitle: "Ein sicheres Passwort wählen",
            personalSubTitle: "Persönliche Informationen",
            personalSubMessage: "Verwaltung von Vorname, Nachname und E-Mail-Adresse",
            totpStep1: "Eine der folgenden Apps auf dem Smartphone installieren:",
            totpStep2: "App öffnen und Barcode scannen.",
            totpStep3:
                "Den von der App generierten One-time Code eingeben und auf Speichern klicken.",
            totpStep3DeviceName:
                "Einen Gerätenamen angeben, um die Verwaltung der OTP-Geräte zu erleichtern.",
            totpManualStep2: "App öffnen und den folgenden Schlüssel eingeben.",
            totpManualStep3:
                "Die folgenden Konfigurationswerte verwenden, falls sie in der App angepasst werden können:",
            totpUnableToScan: "Barcode nicht scannbar?",
            deletingImplies: "Die Löschung des Kontos bedeutet:",
            errasingData: "Löschen aller Daten",
            missingUsernameMessage: "Benutzername eingeben.",
            missingFirstNameMessage: "Vorname eingeben.",
            missingLastNameMessage: "Nachname eingeben.",
            missingEmailMessage: "E-Mail-Adresse eingeben.",
            missingPasswordMessage: "Passwort eingeben.",
            missingTotpMessage: "One-time Code eingeben.",
            missingTotpDeviceNameMessage: "Gerätename angeben.",
            readOnlyUserMessage:
                "Das Benutzerkonto kann nicht geändert werden, da es schreibgeschützt ist.",
            readOnlyUsernameMessage:
                "Der Benutzername kann nicht geändert werden, da er schreibgeschützt ist.",
            readOnlyPasswordMessage:
                "Das Passwort kann nicht geändert werden, da es schreibgeschützt ist.",
            accountUpdatedMessage: "Das Benutzerkonto wurde aktualisiert.",
            accountPasswordUpdatedMessage: "Das Passwort wurde aktualisiert.",
            federatedIdentityRemovingLastProviderMessage:
                "Der letzte Eintrag kann nicht entfernt werden, da kein Passwort vorhanden ist.",
            staleCodeAccountMessage:
                "Diese Seite ist nicht mehr gültig. Noch einmal versuchen.",
            accountDisabledMessage:
                "Das Benutzerkonto ist gesperrt. Den Admin kontaktieren.",
            accountTemporarilyDisabledMessage:
                "Das Benutzerkonto ist temporär gesperrt. Den Admin kontaktieren oder später noch einmal versuchen.",
            requestsWaitingApproval: "Anfragen, die auf Genehmigung warten",
            notHaveAnyResource: "Keine Ressourcen vorhanden",
            noResourcesSharedWithYou: "Es werden keine Ressourcen geteilt",
            havePermissionRequestsWaitingForApproval:
                "{0} Genehmigungsanfrage(n) warten auf die Genehmigung.",
            clickHereForDetails: "Hier klicken für Details.",
            authorizedProviderMessage:
                "Autorisierte Provider, die mit dem Konto verknüpft sind",
            identityProviderMessage:
                "Das Konto mit Identitätsprovidern verknüpfen, die konfiguriert wurden",
            removeAccessMessage:
                "Der Zugriff muss erneut gewährt werden, wenn diese Anwendung verwendet werden soll.",
            authenticatorFinishSetUpTitle: "Zwei-Faktor-Authentifizierung",
            authenticatorFinishSetUpMessage:
                "Bei jeder Anmeldung am Keycloak-Konto ist ein Zwei-Faktor-Authentifizierungscode einzugeben.",
            authenticatorSubMessage:
                "Zur Erhöhung der Sicherheit des Kontos mindestens eine der verfügbaren Zwei-Faktor-Authentifizierungsmethoden aktivieren.",
            authenticatorMobileMessage:
                "Authenticator-Anwendungen auf dem Telefon verwenden, um Verifizierungscodes als Zwei-Faktor-Authentifizierung zu erhalten.",
            authenticatorMobileFinishSetUpMessage:
                "Die Authenticator-Anwendung wurde an das Telefon gebunden.",
            authenticatorSMSMessage:
                "Keycloak sendet den Verifizierungscode an das Telefon als Zwei-Faktor-Authentifizierung.",
            smscodeIntroMessage:
                "Rufnummer eingeben, dann wird ein Verifizierungscode an das Telefon gesendet.",
            mobileSetupStep1:
                "Eine Authenticator-Anwendung auf dem Telefon installieren. Die hier aufgeführten Anwendungen werden unterstützt.",
            mobileSetupStep2: "Anwendung öffnen und Barcode scannen:",
            mobileSetupStep3:
                "Den von der Anwendung bereitgestellten Einmalcode eingeben und auf Speichern klicken, um die Einrichtung abzuschließen.",
            scanBarCode: "Barcode scannen?",
            chooseYourCountry: "Land wählen",
            enterYourPhoneNumber: "Telefonnummer eingeben",
            enterYourVerficationCode: "Verifizierungscode eingeben",
            authenticator: "Mehrfach\u00adauthentifizierung",
            applicationsHtmlTitle: "Apps",
            "role_view-applications": "Apps ansehen",
            "role_manage-applications": "Apps verwalten",
            backToApplication: "&laquo; Zurück zur App",
            applications: "Apps",
            application: "App",
            enterBarCode: "Einmalcode eingeben"
        },
        // @ts-expect-error An empty English entry keeps Keycloak's defaults instead of falling back to German.
        en: {}
    })
    .build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
