import { useEffect, useLayoutEffect, useRef } from "react";
import { cn } from "cn";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import { useSetClassName } from "keycloakify/tools/useSetClassName";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { cardClassName, cardFooterClassName, cardHeaderClassName, cardTitleClassName } from "@/components/ui/card";
import { Formation } from "@/components/Formation";
import { fitLongestWord } from "@/components/fitLongestWord";
import { LanguageList } from "@/components/LanguageList";
import { Logo } from "@/components/Logo";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";

const LONG_TITLE_LENGTH = 24;

export default function Template(props: TemplateProps<KcContext, I18n>) {
    const {
        displayInfo = false,
        displayMessage = true,
        displayRequiredFields = false,
        headerNode,
        socialProvidersNode = null,
        infoNode = null,
        documentTitle,
        bodyClassName,
        kcContext,
        i18n,
        doUseDefaultCss,
        classes,
        children
    } = props;

    const { kcClsx } = getKcClsx({ doUseDefaultCss, classes });

    const { msg, msgStr, currentLanguage, enabledLanguages } = i18n;

    const { realm, auth, url, message, isAppInitiatedAction, pageId } = kcContext;

    const realmName = realm.displayName || realm.name;
    const isAlertShown = displayMessage && message !== undefined && (message.type !== "warning" || !isAppInitiatedAction);
    const isErrorHiddenByPage = message?.type === "error";
    const titleMessage = isAlertShown || isErrorHiddenByPage || pageId === "error.ftl" ? message?.summary : undefined;

    useEffect(() => {
        const title = documentTitle ?? msgStr("loginTitle", realmName);
        document.title = titleMessage === undefined ? title : `${toPlainText(titleMessage)} | ${title}`;
    }, [documentTitle, msgStr, realmName, titleMessage]);

    useEffect(keepInvalidFieldsDescribed, []);

    const titleRef = useRef<HTMLHeadingElement>(null);

    useLayoutEffect(() => fitTitle(titleRef.current));

    useSetClassName({
        qualifiedName: "html",
        className: kcClsx("kcHtmlClass")
    });

    useSetClassName({
        qualifiedName: "body",
        className: cn(kcClsx("kcBodyClass"), bodyClassName)
    });

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });

    if (!isReadyToRender) {
        return null;
    }

    const isUsernameShown = auth !== undefined && auth.showUsername && !auth.showResetCredentials;

    return (
        <div
            className={cn(
                kcClsx("kcLoginClass"),
                "mx-auto grid min-h-screen max-w-336 grid-cols-[minmax(0,1fr)] content-start gap-3 px-3 pt-3 pb-6",
                "split:grid-cols-[minmax(0,1.25fr)_minmax(22rem,28rem)] split:content-normal split:items-center split:gap-x-[clamp(2rem,5vw,5rem)] split:p-(--shell-pad)"
            )}
        >
            <header
                id="kc-header"
                className={cn(
                    kcClsx("kcHeaderClass"),
                    "grid grid-cols-[minmax(6.5rem,8rem)_minmax(0,12.5rem)] items-center justify-between gap-3 px-2",
                    "split:sticky split:top-(--shell-pad) split:-mb-(--shell-pad) split:h-[calc(100vh-var(--shell-pad))] split:grid-cols-1 split:grid-rows-[auto_1fr]",
                    "split:items-stretch split:justify-normal split:gap-0 split:self-start split:px-0"
                )}
            >
                <div id="kc-header-wrapper" className={kcClsx("kcHeaderWrapperClass")}>
                    <Logo alt={realmName} className="w-full split:w-[clamp(9rem,15vw,13rem)]" />
                </div>
                <div
                    className={cn(
                        "aspect-[416/166] w-full overflow-hidden",
                        "split:-ml-(--shell-pad) split:aspect-auto split:w-[calc(100%+var(--shell-pad))] split:max-w-[54rem] split:self-end"
                    )}
                >
                    <Formation
                        className={cn(
                            "mt-[calc(-100%*142/416)] ml-[calc(-100%*112/416)] w-[calc(100%*640/416)] max-w-none",
                            "split:m-0 split:w-full"
                        )}
                    />
                </div>
            </header>
            <main className={cn(kcClsx("kcFormCardClass"), cardClassName, "split:my-6")}>
                <header className={cn(kcClsx("kcFormHeaderClass"), cardHeaderClassName)}>
                    {enabledLanguages.length > 1 && (
                        <nav
                            id="kc-locale"
                            className={cn(kcClsx("kcLocaleMainClass"), "-mt-3 -mb-2 justify-self-end")}
                            aria-label={msgStr("languages")}
                        >
                            <div id="kc-locale-wrapper" className={kcClsx("kcLocaleWrapperClass")}>
                                <LanguageList
                                    id="language-switch1"
                                    languages={enabledLanguages}
                                    currentLanguageTag={currentLanguage.languageTag}
                                    currentLinkId="kc-current-locale-link"
                                />
                            </div>
                        </nav>
                    )}
                    <h1 id="kc-page-title" className={cardTitleClassName} ref={titleRef}>
                        {headerNode}
                    </h1>
                    {isUsernameShown && (
                        <div id="kc-username" className="flex flex-wrap items-center gap-x-4 font-semibold [overflow-wrap:anywhere]">
                            <span id="kc-attempted-username">{auth.attemptedUsername}</span>
                            <a
                                id="reset-login"
                                href={url.loginRestartFlowUrl}
                                className={cn(buttonVariants({ variant: "link" }), "text-sm text-muted-foreground")}
                            >
                                {msg("restartLoginTooltip")}
                            </a>
                        </div>
                    )}
                    {displayRequiredFields && (
                        <p className="text-sm text-muted-foreground">
                            <span className="required">*</span> {msg("requiredFields")}
                        </p>
                    )}
                </header>
                <div id="kc-content">
                    <div id="kc-content-wrapper">
                        {isAlertShown && (
                            <Alert variant={message.type} className={cn(`alert-${message.type}`, kcClsx("kcAlertClass"))}>
                                <AlertTitle
                                    className={kcClsx("kcAlertTitleClass")}
                                    dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }}
                                />
                            </Alert>
                        )}
                        {children}
                        {auth !== undefined && auth.showTryAnotherWayLink && (
                            <form id="kc-select-try-another-way-form" action={url.loginAction} method="post">
                                <div className={kcClsx("kcFormGroupClass")}>
                                    <input type="hidden" name="tryAnotherWay" value="on" />
                                    <a
                                        href="#"
                                        id="try-another-way"
                                        className={cn(buttonVariants({ variant: "link" }), "justify-self-start")}
                                        onClick={event => {
                                            document.forms["kc-select-try-another-way-form" as never].requestSubmit();
                                            event.preventDefault();
                                            return false;
                                        }}
                                    >
                                        {msg("doTryAnotherWay")}
                                    </a>
                                </div>
                            </form>
                        )}
                        {socialProvidersNode}
                    </div>
                </div>
                {displayInfo && (
                    <div id="kc-info" className={cn(kcClsx("kcSignUpClass"), cardFooterClassName)}>
                        <div id="kc-info-wrapper" className={kcClsx("kcInfoAreaWrapperClass")}>
                            {infoNode}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

function fitTitle(title: HTMLHeadingElement | null) {
    if (title === null) return;
    title.toggleAttribute("data-long", (title.textContent ?? "").length > LONG_TITLE_LENGTH);
    fitLongestWord(title);
}

function toPlainText(html: string) {
    return new DOMParser().parseFromString(html, "text/html").body.textContent ?? html;
}

function describeInvalidFieldsByTheirError() {
    document.querySelectorAll<HTMLElement>('[aria-invalid="true"][id]').forEach(field => {
        const error = field.closest(".kcFormGroupClass")?.querySelector("[id^='input-error']") ?? document.getElementById("input-error");
        if (error !== null) {
            field.setAttribute("aria-describedby", error.id);
        }
    });
}

function keepInvalidFieldsDescribed() {
    describeInvalidFieldsByTheirError();
    const observer = new MutationObserver(describeInvalidFieldsByTheirError);
    observer.observe(document.body, { subtree: true, attributeFilter: ["aria-invalid"] });
    return () => observer.disconnect();
}
