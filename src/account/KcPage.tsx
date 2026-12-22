import { Suspense } from "react";
import type { ClassKey } from "keycloakify/account";
import type { KcContext } from "./KcContext";
import { useI18n } from "./i18n";
import DefaultPage from "keycloakify/account/DefaultPage";
import Template from "./Template";
import { buttonVariants } from "@/components/ui/button";
import { formItemClassName, formMessageClassName } from "@/components/ui/form";
import { inputClassName } from "@/components/ui/input";
import { labelClassName } from "@/components/ui/label";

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
                                classes={classes}
                                Template={Template}
                                doUseDefaultCss={false}
                            />
                        );
                }
            })()}
        </Suspense>
    );
}

const classes = {
    kcBodyClass: "bg-background text-foreground",
    kcButtonPrimaryClass: buttonVariants({ variant: "default" }),
    kcButtonDefaultClass: buttonVariants({ variant: "link" }),
    kcFormGroupClass: formItemClassName,
    kcLabelClass: labelClassName,
    kcInputClass: inputClassName,
    kcInputErrorMessageClass: formMessageClassName
} satisfies { [key in ClassKey]?: string };
