import * as React from "react";
import { cn } from "cn";

const labelClassName = "inline-block font-semibold";

function Label({ className, ...props }: React.ComponentProps<"label">) {
    return (
        <label data-slot="label" className={cn(labelClassName, className)} {...props} />
    );
}

export { Label, labelClassName };
