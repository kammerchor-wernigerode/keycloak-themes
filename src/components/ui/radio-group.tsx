import * as React from "react";
import { cn } from "cn";

const radioGroupItemClassName = "sr-only";

const radioGroupTileClassName = [
    "relative block min-h-14 cursor-pointer rounded-control border-[1.5px] border-input py-3.5 pr-4 pl-12 font-semibold not-last:mb-2",
    "before:absolute before:top-1/2 before:left-3.5 before:size-[1.375rem] before:-translate-y-1/2 before:rounded-full",
    "before:border-[1.5px] before:border-input before:bg-card before:content-['']",
    "[input:checked+&]:border-2 [input:checked+&]:border-primary [input:checked+&]:bg-secondary",
    "[input:checked+&]:before:border-2 [input:checked+&]:before:border-primary",
    "[input:checked+&]:before:bg-[radial-gradient(var(--primary)_0_0.3rem,var(--card)_0.33rem)]",
    "[input:focus-visible+&]:outline-3 [input:focus-visible+&]:outline-offset-2 [input:focus-visible+&]:outline-ring",
    "forced-colors:[input:checked+&]:border-3 forced-colors:[input:checked+&]:border-[Highlight]",
    "forced-colors:[input:checked+&]:before:border-[Highlight]",
    "forced-colors:[input:checked+&]:before:[forced-color-adjust:none]",
    "forced-colors:[input:checked+&]:before:bg-[radial-gradient(Highlight_0_0.3rem,Canvas_0.33rem)]"
].join(" ");

function RadioGroup({ className, ...props }: React.ComponentProps<"fieldset">) {
    return (
        <fieldset data-slot="radio-group" className={cn("grid", className)} {...props} />
    );
}

function RadioGroupItem({
    className,
    ...props
}: Omit<React.ComponentProps<"input">, "type">) {
    return (
        <input
            type="radio"
            data-slot="radio-group-item"
            className={cn(radioGroupItemClassName, className)}
            {...props}
        />
    );
}

function RadioGroupTile({ className, ...props }: React.ComponentProps<"label">) {
    return (
        <label
            data-slot="radio-group-tile"
            className={cn(radioGroupTileClassName, className)}
            {...props}
        />
    );
}

export {
    RadioGroup,
    RadioGroupItem,
    RadioGroupTile,
    radioGroupItemClassName,
    radioGroupTileClassName
};
