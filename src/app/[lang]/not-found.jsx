"use client";

import Link from "next/link";
import styled from "styled-components";
import PageCard from "../../Components/PageCard/PageCard";
import { useLanguage } from "../../i18n/LanguageContext";
import { pathFor } from "../../i18n/routes";

const Container = styled(PageCard)`
    text-align: center;

    h1 {
        margin: 0 0 12px;
        font-size: 1.6rem;
    }

    p {
        margin: 0 0 24px;
        color: var(--text-muted);
    }

    a {
        display: inline-block;
        padding: 12px 20px;
        border-radius: 10px;
        background-color: var(--black);
        color: var(--header-color);
        font-weight: 600;
        text-decoration: none;
    }

    a:focus-visible {
        outline: 2px solid #8f84c8;
        outline-offset: 2px;
    }
`;

// Página 404 no idioma da URL (ex.: /en/qualquer-coisa)
export default function NotFound() {
    const { t, lang } = useLanguage();

    return (
        <Container>
            <h1>{t.notFound.title}</h1>
            <p>{t.notFound.text}</p>
            <Link href={pathFor(lang, "about")}>{t.notFound.back}</Link>
        </Container>
    );
}
