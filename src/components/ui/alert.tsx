import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const alertVariants = cva(
    [
        "grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-control border-l-4 px-4 py-3 text-card-foreground [overflow-wrap:anywhere]",
        "before:mt-[0.15em] before:size-5 before:content-[''] before:mask-contain before:mask-center before:mask-no-repeat",
        "focus-visible:outline-3 forced-colors:before:bg-[CanvasText]"
    ],
    {
        variants: {
            variant: {
                error: "border-destructive bg-destructive-muted before:bg-destructive before:mask-(--icon-error)",
                warning:
                    "border-warning bg-warning-muted before:bg-warning before:mask-(--icon-warning)",
                success:
                    "border-success bg-success-muted before:bg-success before:mask-(--icon-success)",
                info: "border-foreground bg-secondary before:bg-foreground before:mask-(--icon-info)"
            }
        },
        defaultVariants: {
            variant: "info"
        }
    }
);

type AlertVariant = NonNullable<VariantProps<typeof alertVariants>["variant"]>;

function roleOf(variant: AlertVariant) {
    return variant === "error" || variant === "warning" ? "alert" : "status";
}

const Alert = React.forwardRef<
    HTMLDivElement,
    React.ComponentProps<"div"> & { variant?: AlertVariant }
>(({ className, variant = "info", ...props }, ref) => (
    <div
        ref={ref}
        data-slot="alert"
        role={roleOf(variant)}
        className={cn(alertVariants({ variant }), className)}
        {...props}
    />
));
Alert.displayName = "Alert";

function AlertTitle({ className, ...props }: React.ComponentProps<"span">) {
    return (
        <span
            data-slot="alert-title"
            className={cn("font-semibold", className)}
            {...props}
        />
    );
}

export { Alert, AlertTitle, alertVariants };
