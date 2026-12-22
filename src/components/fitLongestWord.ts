/** Exposes the width of the longest word in em, so the font size of a title can shrink until that word fits on one line. */
export function fitLongestWord(title: HTMLElement) {
    exposeLongestWordWidth(title);
    void document.fonts.ready.then(() => exposeLongestWordWidth(title));
}

/** Newsreader draws wider letters at large sizes, so the largest title size yields a ratio that is safe for every size. */
function exposeLongestWordWidth(title: HTMLElement) {
    const { fontSize, overflowWrap, width } = title.style;
    Object.assign(title.style, {
        fontSize: "var(--title-size)",
        overflowWrap: "normal",
        width: "min-content"
    });
    const widthInEm =
        title.getBoundingClientRect().width /
        parseFloat(getComputedStyle(title).fontSize);
    Object.assign(title.style, { fontSize, overflowWrap, width });
    title.style.setProperty("--longest-word-width", String(widthInEm));
}
