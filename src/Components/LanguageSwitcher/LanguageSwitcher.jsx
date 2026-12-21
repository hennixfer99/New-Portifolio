"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styled from "styled-components";
import { useLanguage } from "../../i18n/LanguageContext";
import { LANGUAGE_NAMES, SUPPORTED_LANGUAGES } from "../../i18n/translations";
import { parsePath, pathFor } from "../../i18n/routes";
import { markLanguageSwitch } from "../../i18n/languageTransition";

const Group = styled.div`
    display: inline-flex;
    flex: 0 0 auto;
    padding: 3px;
    gap: 2px;
    background-color: var(--surface);
    border: 1px solid var(--border-soft);
    border-radius: 999px;

    a {
        min-width: 38px;
        padding: 6px 9px;
        border-radius: 999px;
        color: var(--text-muted);
        font-size: 0.78rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-align: center;
        text-decoration: none;
        transition:
            background-color 0.2s ease,
            color 0.2s ease;
    }

    a:hover {
        color: var(--black);
    }

    a[aria-current="true"] {
        background-color: var(--black);
        color: var(--header-color);
    }

    a:focus-visible {
        outline: 2px solid #8f84c8;
        outline-offset: 2px;
    }
`;

// Links de verdade (<a href hreflang>) em vez de botões: o Google segue
// esses links e descobre as versões em outros idiomas de cada página.
function LanguageSwitcher() {
    const { lang, t } = useLanguage();
    const { section } = parsePath(usePathname());

    function remember(code) {
        // Lembra a escolha para quem voltar pelo endereço raiz "/"
        document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=31536000; samesite=lax`;
        if (code !== lang) markLanguageSwitch();
    }

    return (
        <Group role="group" aria-label={t.nav.language}>
            {SUPPORTED_LANGUAGES.map((code) => (
                <Link
                    key={code}
                    href={pathFor(code, section || "about")}
                    hrefLang={code}
                    lang={code}
                    title={LANGUAGE_NAMES[code]}
                    aria-label={LANGUAGE_NAMES[code]}
                    aria-current={lang === code}
                    onClick={() => remember(code)}
                >
                    {code.toUpperCase()}
                </Link>
            ))}
        </Group>
    );
}

export default LanguageSwitcher;
