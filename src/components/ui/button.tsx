import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonClasses = cva(
    [
        "inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-control border-2 px-6",
        "text-center font-bold no-underline",
        "disabled:cursor-not-allowed disabled:border-transparent disabled:bg-muted disabled:text-muted-foreground disabled:brightness-100",
        "forced-colors:disabled:border-[GrayText] forced-colors:disabled:text-[GrayText]"
    ],
    {
        variants: {
            variant: {
                default:
                    "border-transparent bg-primary text-primary-foreground hover:brightness-[1.15]",
                outline:
                    "border-card-foreground bg-card text-card-foreground hover:bg-secondary",
                link: [
                    "min-h-11 border-transparent bg-transparent px-0 font-semibold text-inherit",
                    "underline decoration-1 underline-offset-[0.2em] hover:decoration-2"
                ]
            },
            size: {
                default: "",
                lg: [
                    "min-h-18 justify-between px-4 py-3 text-left",
                    "after:h-3.5 after:w-7 after:shrink-0 after:bg-current after:content-['']",
                    "after:mask-(--icon-note) after:mask-contain after:mask-center after:mask-no-repeat",
                    "forced-colors:after:bg-[CanvasText]"
                ]
            },
            block: {
                true: "w-full"
            }
        },
        defaultVariants: {
            variant: "default",
            size: "default"
        }
    }
);

function buttonVariants(props?: VariantProps<typeof buttonClasses>) {
    return cn(buttonClasses(props));
}

function Button({
    className,
    variant,
    size,
    block,
    ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonClasses>) {
    return (
        <button
            data-slot="button"
            className={cn(buttonVariants({ variant, size, block }), className)}
            {...props}
        />
    );
}

export { Button, buttonVariants };
