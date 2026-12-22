export const cardClassName =
    "grid grid-cols-[minmax(0,1fr)] gap-(--stack) rounded-[3px] border-3 border-frame bg-card p-(--card-pad) text-card-foreground";

export const cardHeaderClassName = [
    "@container grid grid-cols-[minmax(0,1fr)] gap-2",
    "after:mt-3 after:-me-(--card-pad) after:h-[3px] after:w-[calc(100%+2*var(--card-pad))] after:justify-self-end",
    "split:after:w-[calc((100%+var(--card-pad))*0.62)]",
    "after:bg-frame after:content-[''] forced-colors:after:bg-[CanvasText]"
].join(" ");

export const cardTitleClassName = [
    "font-serif leading-[1.1] font-medium tracking-[-0.01em] hyphens-manual [overflow-wrap:anywhere]",
    "data-long:[--title-size:1.75rem]"
].join(" ");

export const cardFooterClassName = [
    "grid gap-3 text-muted-foreground",
    "before:-me-(--card-pad) before:h-[3px] before:w-[calc(100%+2*var(--card-pad))] before:justify-self-end",
    "split:before:w-[calc((100%+var(--card-pad))*0.84)]",
    "before:bg-frame before:content-[''] forced-colors:before:bg-[CanvasText]"
].join(" ");
