import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const inputVariants = cva(
    [
        "block min-h-12 w-full min-w-0 rounded-control border-[1.5px] border-input bg-card px-4 text-card-foreground",
        "placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-offset-1",
        "aria-invalid:border-2 aria-invalid:border-destructive aria-invalid:bg-destructive-muted",
        "forced-colors:aria-invalid:border-4 forced-colors:aria-invalid:border-double",
        "disabled:cursor-not-allowed disabled:bg-background disabled:text-muted-foreground"
    ],
    {
        variants: {
            variant: {
                default: "",
                code: "tracking-[0.2em] tabular-nums"
            }
        },
        defaultVariants: {
            variant: "default"
        }
    }
);

const inputGroupClassName = "group relative flex [&>input]:pr-44";

const inputGroupActionClassName = [
    "absolute inset-y-0.5 right-0.5 min-w-22 cursor-pointer rounded-control bg-card px-3 group-has-aria-invalid:bg-destructive-muted",
    "text-sm font-semibold text-card-foreground underline underline-offset-[0.2em]",
    "before:content-[attr(aria-label)] focus-visible:-outline-offset-3"
].join(" ");

function Input({
    className,
    variant,
    ...props
}: React.ComponentProps<"input"> & VariantProps<typeof inputVariants>) {
    return (
        <input
            data-slot="input"
            className={cn(inputVariants({ variant }), className)}
            {...props}
        />
    );
}

export { Input, inputVariants, inputGroupClassName, inputGroupActionClassName };
