"use client";

import styled from "styled-components";
import PageCard from "../../Components/PageCard/PageCard";
import { useLanguage } from "../../i18n/LanguageContext";

const Container = styled(PageCard)`
    max-width: 820px;
    line-height: 1.65;

    h1 {
        margin: 0 0 6px;
        font-size: 1.6rem;
    }

    .updated {
        margin: 0 0 28px;
        color: var(--text-muted);
        font-size: 0.9rem;
    }

    h2 {
        margin: 28px 0 8px;
        font-size: 1.1rem;
    }

    p {
        margin: 0 0 12px;
        color: var(--black);
    }
`;

function Privacy() {
    const { t } = useLanguage();
    const { privacy } = t;

    return (
        <Container>
            <h1>{privacy.title}</h1>
            <p className="updated">{privacy.updated}</p>
            {privacy.sections.map((section) => (
                <section key={section.title}>
                    <h2>{section.title}</h2>
                    {section.text.map((paragraph) => (
                        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                </section>
            ))}
        </Container>
    );
}

export default Privacy;
