import { Suspense, lazy } from "react";
import type { ClassKey } from "keycloakify/login";
import type { KcContext } from "./KcContext";
import { useI18n } from "./i18n";
import DefaultPage from "keycloakify/login/DefaultPage";
import Template from "./Template";
import { alertVariants } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import {
    formItemClassName,
    formMessageClassName,
    formSettingsClassName
} from "@/components/ui/form";
import {
    inputGroupActionClassName,
    inputGroupClassName,
    inputVariants
} from "@/components/ui/input";
import { labelClassName } from "@/components/ui/label";
import {
    radioGroupItemClassName,
    radioGroupTileClassName
} from "@/components/ui/radio-group";
const UserProfileFormFields = lazy(
    () => import("keycloakify/login/UserProfileFormFields")
);

const doMakeUserConfirmPassword = true;

export default function KcPage(props: { kcContext: KcContext }) {
    const { kcContext } = props;

    const { i18n } = useI18n({ kcContext });

    return (
        <Suspense>
            {(() => {
                switch (kcContext.pageId) {
                    default:
                        return (
                            <DefaultPage
                                kcContext={kcContext}
                                i18n={i18n}
                                classes={classesByPage[kcContext.pageId] ?? classes}
                                Template={Template}
                                doUseDefaultCss={false}
                                UserProfileFormFields={UserProfileFormFields}
                                doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                            />
                        );
                }
            })()}
        </Suspense>
    );
}

type Classes = { [key in ClassKey]?: string };

const classes = {
    kcBodyClass: "bg-field text-field-foreground",
    kcFormGroupClass: formItemClassName,
    kcLabelClass: labelClassName,
    kcInputClass: inputVariants(),
    kcTextareaClass: `${inputVariants()} py-3`,
    kcInputErrorMessageClass: formMessageClassName,
    kcInputHelperTextBeforeClass: "text-sm text-muted-foreground",
    kcInputHelperTextAfterClass: "text-sm text-muted-foreground",
    kcInputGroup: inputGroupClassName,
    kcFormPasswordVisibilityButtonClass: inputGroupActionClassName,
    kcFormPasswordVisibilityIconShow: "hidden",
    kcFormPasswordVisibilityIconHide: "hidden",
    kcFormSettingClass: formSettingsClassName,
    kcFormButtonsClass: "grid basis-full gap-3",
    kcCheckboxInputClass: "kcCheckInputClass",
    kcInputClassCheckboxInput: "kcCheckInputClass",
    kcRecoveryCodesWarning: `${alertVariants({ variant: "warning" })} gap-y-1 *:col-start-2`,
    kcRecoveryCodesActions: "flex flex-wrap gap-x-6 gap-y-3",
    kcButtonPrimaryClass: buttonVariants({ variant: "default" }),
    kcButtonDefaultClass: buttonVariants({ variant: "outline" }),
    kcButtonSecondaryClass: buttonVariants({ variant: "outline" }),
    kcButtonBlockClass: "w-full",
    kcSelectAuthListClass: "grid gap-3",
    kcSelectAuthListItemClass: buttonVariants({
        variant: "outline",
        size: "lg",
        block: true
    }),
    kcSelectAuthListItemIconClass: "hidden",
    kcSelectAuthListItemBodyClass: "grid gap-0.5",
    kcSelectAuthListItemDescriptionClass: "text-sm font-normal text-muted-foreground",
    kcSelectAuthListItemFillClass: "hidden",
    kcSelectAuthListItemArrowClass: "hidden",
    kcLoginOTPListInputClass: radioGroupItemClassName,
    kcLoginOTPListClass: radioGroupTileClassName,
    kcLoginOTPListItemIconBodyClass: "hidden",
    kcFormSocialAccountListClass: "grid gap-3",
    kcFormSocialAccountListButtonClass: buttonVariants({
        variant: "outline",
        block: true
    }),
    kcCommonLogoIdP: "hidden"
} satisfies Classes;

const passkeyListClasses = {
    ...classes,
    kcFormGroupClass: "grid gap-2",
    kcFormOptionsClass: "grid gap-2",
    kcFormButtonsClass: "mt-4",
    kcSelectAuthListItemTitle: "font-semibold",
    kcSelectAuthListItemClass:
        "grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 rounded-control border-[1.5px] border-border px-4 py-3",
    kcSelectAuthListItemIconClass: "",
    kcSelectAuthListItemIconPropertyClass:
        "mt-0.5 block size-6 bg-muted-foreground mask-contain mask-center mask-no-repeat forced-colors:bg-[CanvasText]",
    kcWebAuthnDefaultIcon: "mask-(--icon-key)",
    kcWebAuthnInternal: "mask-(--icon-device)",
    kcSelectAuthListItemArrowIconClass: "grid",
    kcSelectAuthListItemHeadingClass: "font-semibold",
    kcSelectAuthListItemDescriptionClass: "text-sm text-muted-foreground *:not-first:ml-1"
} satisfies Classes;

const classesByPage: Partial<Record<KcContext["pageId"], Classes>> = {
    "webauthn-authenticate.ftl": passkeyListClasses,
    "login-passkeys-conditional-authenticate.ftl": passkeyListClasses
};
