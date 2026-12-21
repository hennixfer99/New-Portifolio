import styled from "styled-components";
import { useLanguage } from "../../i18n/LanguageContext";
import { LANGUAGE_NAMES, SUPPORTED_LANGUAGES } from "../../i18n/translations";

const Group = styled.div`
    display: inline-flex;
    flex: 0 0 auto;
    padding: 3px;
    gap: 2px;
    background-color: var(--surface);
    border: 1px solid var(--border-soft);
    border-radius: 999px;

    button {
        min-width: 38px;
        padding: 6px 9px;
        border: none;
        border-radius: 999px;
        background: transparent;
        color: var(--text-muted);
        font: inherit;
        font-size: 0.78rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        cursor: pointer;
        transition:
            background-color 0.2s ease,
            color 0.2s ease;
    }

    button:hover {
        color: var(--black);
    }

    button[aria-pressed="true"] {
        background-color: var(--black);
        color: var(--header-color);
    }
`;

function LanguageSwitcher() {
    const { lang, setLang, t } = useLanguage();

    return (
        <Group role="group" aria-label={t.nav.language}>
            {SUPPORTED_LANGUAGES.map((code) => (
                <button
                    key={code}
                    type="button"
                    lang={code}
                    title={LANGUAGE_NAMES[code]}
                    aria-label={LANGUAGE_NAMES[code]}
                    aria-pressed={lang === code}
                    onClick={() => setLang(code)}
                >
                    {code.toUpperCase()}
                </button>
            ))}
        </Group>
    );
}

export default LanguageSwitcher;
