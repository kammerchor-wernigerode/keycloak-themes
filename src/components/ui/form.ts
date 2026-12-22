export const formItemClassName = "grid gap-2";

export const formMessageClassName = [
    "relative mt-2 block pl-6 text-sm font-semibold text-destructive [.kcFormGroupClass>&]:mt-0",
    "before:absolute before:top-[0.15em] before:left-0 before:size-4 before:bg-current before:content-['']",
    "before:mask-(--icon-error) before:mask-contain before:mask-center before:mask-no-repeat",
    "forced-colors:before:bg-[CanvasText]"
].join(" ");

export const formSettingsClassName =
    "-my-3 flex! flex-wrap last:mb-0 items-center justify-between gap-x-4 gap-y-0";
