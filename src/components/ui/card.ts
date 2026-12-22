export const cardClassName =
    "grid grid-cols-[minmax(0,1fr)] gap-(--stack) rounded-[3px] border-3 border-frame bg-card p-(--card-pad) text-card-foreground";

export const cardHeaderClassName = [
    "grid gap-2",
    "after:mt-3 after:-mr-(--card-pad) after:h-[3px] after:w-[calc((100%+var(--card-pad))*0.62)] after:justify-self-end",
    "after:bg-frame after:content-[''] forced-colors:after:bg-[CanvasText]"
].join(" ");

export const cardTitleClassName = [
    "font-serif text-(length:--title-size) leading-[1.1] font-medium tracking-[-0.01em] hyphens-manual [overflow-wrap:anywhere]",
    "data-long:text-[1.75rem]"
].join(" ");

export const cardFooterClassName = [
    "grid gap-3 text-muted-foreground",
    "before:-mr-(--card-pad) before:h-[3px] before:w-[calc((100%+var(--card-pad))*0.84)] before:justify-self-end",
    "before:bg-frame before:content-[''] forced-colors:before:bg-[CanvasText]"
].join(" ");
