type Language = { languageTag: string; label: string; href: string };

const languageLinkClassName = [
    "inline-grid min-h-11 place-items-center text-sm font-semibold no-underline hover:underline",
    "aria-[current=true]:underline aria-[current=true]:decoration-3 aria-[current=true]:underline-offset-[0.35em]"
].join(" ");

export function LanguageList(props: {
    id?: string;
    languages: Language[];
    currentLanguageTag: string;
    currentLinkId?: string;
}) {
    const { id, languages, currentLanguageTag, currentLinkId } = props;

    return (
        <ul id={id} className="flex gap-3">
            {languages.map(({ languageTag, label, href }, index) => {
                const isCurrent = languageTag === currentLanguageTag;
                return (
                    <li key={languageTag}>
                        <a
                            id={
                                isCurrent && currentLinkId
                                    ? currentLinkId
                                    : `language-${index + 1}`
                            }
                            className={languageLinkClassName}
                            href={href}
                            lang={languageTag}
                            hrefLang={languageTag}
                            aria-current={isCurrent}
                        >
                            {label}
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}
