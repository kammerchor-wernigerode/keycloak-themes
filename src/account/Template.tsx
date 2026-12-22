import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "cn";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { getKcClsx } from "keycloakify/account/lib/kcClsx";
import { useSetClassName } from "keycloakify/tools/useSetClassName";
import { useInitialize } from "keycloakify/account/Template.useInitialize";
import type { TemplateProps } from "keycloakify/account/TemplateProps";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { cardClassName } from "@/components/ui/card";
import { fitLongestWord } from "@/components/fitLongestWord";
import { LanguageList } from "@/components/LanguageList";
import { Logo } from "@/components/Logo";
import { labelTableCells } from "./labelTableCells";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";

const navLabelKeys = {
    account: "account",
    password: "password",
    totp: "authenticator",
    social: "federatedIdentity",
    sessions: "sessions",
    applications: "applications",
    log: "log",
    authorization: "myResources"
} as const;

export default function Template(props: TemplateProps<KcContext, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, active, classes, children } = props;

    const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });

    const { msg, msgStr, currentLanguage, enabledLanguages } = i18n;

    const { url, features, realm, message, referrer, account } = kcContext;

    const realmDisplayName = (realm as { displayName?: string }).displayName;

    const alertRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const pageLabel = active in navLabelKeys ? msgStr(navLabelKeys[active as keyof typeof navLabelKeys]) : undefined;
        const title = msgStr("accountManagementTitle");
        document.title = pageLabel === undefined ? title : `${pageLabel} | ${title}`;
    }, [active, msgStr]);

    useEffect(() => {
        const removeLabel = msgStr("doRemove");
        document.body.style.setProperty("--label-remove", JSON.stringify(removeLabel));
        document.querySelectorAll("button:has(> .pficon-delete)").forEach(button => button.setAttribute("aria-label", removeLabel));
    });

    useLayoutEffect(() => labelTableCells(document));

    useLayoutEffect(() => connectFederatedIdentityLabels());

    useLayoutEffect(() => document.querySelectorAll<HTMLElement>(".content-area h2").forEach(fitLongestWord));

    useSetClassName({
        qualifiedName: "html",
        className: kcClsx("kcHtmlClass")
    });

    useSetClassName({
        qualifiedName: "body",
        className: cn("admin-console", "user", kcClsx("kcBodyClass"))
    });

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });

    useEffect(() => alertRef.current?.focus(), [isReadyToRender]);

    if (!isReadyToRender) {
        return null;
    }

    return (
        <>
            <header
                className={cn(
                    "relative bg-field text-field-foreground",
                    "after:absolute after:right-0 after:bottom-0 after:h-[3px] after:w-full after:bg-frame split:after:w-[62%] after:content-[''] forced-colors:after:bg-[CanvasText]"
                )}
            >
                <div
                    className={cn(
                        "mx-auto flex max-w-288 flex-wrap items-center gap-x-3 gap-y-2 px-3 pt-3 pb-[calc(0.75rem+3px)]",
                        "split:gap-x-6 split:px-[clamp(1rem,4vw,2.5rem)]"
                    )}
                >
                    <h1 className="mr-auto py-1.5">
                        <Logo alt={realmDisplayName ?? msgStr("accountManagementTitle")} className="w-26 split:w-[clamp(7.5rem,12vw,10rem)]" />
                    </h1>
                    {enabledLanguages.length > 1 && (
                        <div id="kc-locale-dropdown" className="order-3 -mt-2 basis-full split:order-none split:mt-0 split:basis-auto">
                            <LanguageList
                                languages={enabledLanguages}
                                currentLanguageTag={currentLanguage.languageTag}
                                currentLinkId="kc-current-locale-link"
                            />
                        </div>
                    )}
                    {referrer?.url && (
                        <a href={referrer.url} id="referrer" className="font-semibold">
                            {msg("backTo", referrer.name)}
                        </a>
                    )}
                    <span className="font-semibold max-split:hidden">
                        {account.firstName} {account.lastName}
                    </span>
                    <a
                        href={url.getLogoutUrl()}
                        className={cn(
                            buttonVariants({ variant: "outline" }),
                            "min-h-11 border-current bg-transparent text-field-foreground hover:bg-white/25"
                        )}
                    >
                        {msg("doSignOut")}
                    </a>
                </div>
            </header>

            <div
                className={cn(
                    "mx-auto grid max-w-288 grid-cols-[minmax(0,1fr)] items-start gap-4 px-3 py-4",
                    "split:grid-cols-[15rem_minmax(0,40rem)] split:gap-[clamp(1.5rem,4vw,4rem)] split:px-[clamp(1rem,4vw,2.5rem)] split:py-[clamp(1.5rem,4vw,3.5rem)]"
                )}
            >
                <nav>
                    <ul className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] grid-rows-[auto_1fr] items-start gap-x-4 split:grid-cols-1 split:grid-rows-none">
                        <li className="col-start-1 row-start-1">
                            <NavLink href={url.accountUrl} isCurrent={active === "account"}>
                                {msg("account")}
                            </NavLink>
                        </li>
                        <li className="col-start-2 row-span-2 row-start-1 split:col-start-1 split:row-span-1 split:row-start-2 split:mt-6">
                            <span
                                id="nav-security"
                                className="flex min-h-11 items-center text-xs font-semibold text-muted-foreground split:block split:min-h-0 split:pl-7 split:text-sm"
                            >
                                {msg("accountSecuritySidebarTitle")}
                            </span>
                            <ul aria-labelledby="nav-security" className="split:ml-7">
                                {features.passwordUpdateSupported && (
                                    <li>
                                        <NavLink href={url.passwordUrl} isCurrent={active === "password"}>
                                            {msg("password")}
                                        </NavLink>
                                    </li>
                                )}
                                <li>
                                    <NavLink href={url.totpUrl} isCurrent={active === "totp"}>
                                        {msg("authenticator")}
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink href={url.sessionsUrl} isCurrent={active === "sessions"}>
                                        {msg("sessions")}
                                    </NavLink>
                                </li>
                                {features.identityFederation && (
                                    <li>
                                        <NavLink href={url.socialUrl} isCurrent={active === "social"}>
                                            {msg("federatedIdentity")}
                                        </NavLink>
                                    </li>
                                )}
                            </ul>
                        </li>
                        <li className="col-start-1 row-start-2 split:row-start-3 split:mt-6">
                            <ul>
                                <li>
                                    <NavLink href={url.applicationsUrl} isCurrent={active === "applications"}>
                                        {msg("applications")}
                                    </NavLink>
                                </li>
                                {features.log && (
                                    <li>
                                        <NavLink href={url.logUrl} isCurrent={active === "log"}>
                                            {msg("log")}
                                        </NavLink>
                                    </li>
                                )}
                                {realm.userManagedAccessAllowed && features.authorization && (
                                    <li>
                                        <NavLink href={url.resourceUrl} isCurrent={active === "authorization"}>
                                            {msg("myResources")}
                                        </NavLink>
                                    </li>
                                )}
                            </ul>
                        </li>
                    </ul>
                </nav>

                <main className={cn(cardClassName, "content-area")}>
                    {message !== undefined && (
                        <Alert variant={message.type} className={cn("alert", `alert-${message.type}`, "order-1")} tabIndex={-1} ref={alertRef}>
                            <AlertTitle className="kc-feedback-text" dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }} />
                        </Alert>
                    )}
                    <div className="contents *:order-2 [&>:first-child:not(:only-child)]:order-none">{children}</div>
                </main>
            </div>
        </>
    );
}

function connectFederatedIdentityLabels() {
    document.querySelectorAll<HTMLLabelElement>("#federated-identities label").forEach(label => {
        const input = label.closest(".row")?.querySelector("input.form-control");
        if (input) input.id = label.htmlFor;
    });
}

function NavLink(props: { href: string; isCurrent: boolean; children: ReactNode }) {
    const { href, isCurrent, children } = props;

    return (
        <a
            href={href}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
                "relative flex min-h-11 items-center hyphens-manual [overflow-wrap:anywhere] ps-6 text-sm text-foreground no-underline hover:underline focus-visible:-outline-offset-3",
                "split:border-b-2 split:border-input split:pt-2 split:ps-7 split:text-base",
                "aria-[current=page]:font-bold split:aria-[current=page]:border-b-3 split:aria-[current=page]:border-frame",
                "aria-[current=page]:before:absolute aria-[current=page]:before:bottom-[calc(50%-0.5rem)] aria-[current=page]:before:start-0",
                "aria-[current=page]:before:size-4 aria-[current=page]:before:rounded-full aria-[current=page]:before:bg-mark aria-[current=page]:before:content-['']",
                "aria-[current=page]:before:shadow-[0_0_0_2px_var(--frame)] split:aria-[current=page]:before:bottom-[calc(1.375rem-0.5rem-0.25rem)] split:aria-[current=page]:before:start-0.5 split:aria-[current=page]:before:size-[1.125rem]",
                "forced-colors:aria-[current=page]:before:bg-[CanvasText]"
            )}
        >
            {children}
        </a>
    );
}
