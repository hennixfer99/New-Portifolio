import translations, { SUPPORTED_LANGUAGES } from "../i18n/translations";
import { FALLBACK_LANGUAGE, pathFor } from "../i18n/routes";
import { SITE_NAME, SITE_URL, PROFILES } from "./site";

// hreflang de cada versão da página + x-default (para outros idiomas)
export function languageAlternates(section, absolute = false) {
    const prefix = absolute ? SITE_URL : "";
    const languages = Object.fromEntries(
        SUPPORTED_LANGUAGES.map((lang) => [
            translations[lang].htmlLang,
            prefix + pathFor(lang, section),
        ]),
    );
    languages["x-default"] = prefix + pathFor(FALLBACK_LANGUAGE, section);
    return languages;
}

// Metadados completos de uma página: título, descrição, canonical,
// versões em outros idiomas, Open Graph (LinkedIn/WhatsApp) e Twitter/X.
// A imagem de compartilhamento vem de app/[lang]/opengraph-image.jsx.
// Na home ela é injetada automaticamente; nas subpáginas o openGraph próprio
// sobrescreve o herdado, então a imagem é declarada explicitamente.
export function pageMetadata(lang, section) {
    const t = translations[lang];
    const ogImage = `/${lang}/opengraph-image`;
    const images = section === "about" ? undefined : [ogImage];
    const page = t.meta.pages[section];
    const url = pathFor(lang, section);
    const fullTitle =
        section === "about" ? page.title : `${page.title} | ${SITE_NAME}`;

    return {
        title: section === "about" ? { absolute: page.title } : page.title,
        description: page.description,
        alternates: {
            canonical: url,
            languages: languageAlternates(section),
        },
        openGraph: {
            type: section === "about" ? "profile" : "website",
            url,
            siteName: SITE_NAME,
            title: fullTitle,
            description: page.description,
            locale: t.meta.ogLocale,
            alternateLocale: SUPPORTED_LANGUAGES.filter((l) => l !== lang).map(
                (l) => translations[l].meta.ogLocale,
            ),
            ...(images && { images }),
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description: page.description,
            ...(images && { images }),
        },
    };
}

// Dados estruturados (schema.org) para o Google entender quem é a pessoa
export function personJsonLd(lang) {
    const t = translations[lang];

    return {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Henrique Ferreira Mendes",
        url: SITE_URL + pathFor(lang, "about"),
        image: `${SITE_URL}/${lang}/opengraph-image`,
        jobTitle: t.about.role,
        description: t.meta.pages.about.description,
        worksFor: {
            "@type": "Organization",
            name: "Sapoti Logística Integrada",
        },
        alumniOf: [
            { "@type": "CollegeOrUniversity", name: "Fatec Rubens Lara" },
            { "@type": "EducationalOrganization", name: "Kenzie Academy Brasil" },
        ],
        address: {
            "@type": "PostalAddress",
            addressLocality: "Guarujá",
            addressRegion: "SP",
            addressCountry: "BR",
        },
        knowsAbout: [
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "Node.js",
            "Python",
            "PostgreSQL",
            "Desenvolvimento Full Stack",
        ],
        knowsLanguage: ["pt-BR", "en", "es"],
        sameAs: [PROFILES.github, PROFILES.linkedin],
    };
}
