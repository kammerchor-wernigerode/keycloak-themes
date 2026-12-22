import * as React from "react";

function Checkbox(props: Omit<React.ComponentProps<"input">, "type">) {
    return <input type="checkbox" data-slot="checkbox" {...props} />;
}

export { Checkbox };
