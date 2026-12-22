// Mapa de URLs por idioma. Cada página tem um slug traduzido (melhor para SEO):
//   /pt            /en              /es
//   /pt/projetos   /en/projects     /es/proyectos
//   /pt/certificados /en/certificates /es/certificados
//   /pt/contato      /en/contact     /es/contacto
//   /pt/privacidade  /en/privacy     /es/privacidad
// Para criar uma página nova: adicione a chave em SECTIONS e o slug nos 3 idiomas.

import { SUPPORTED_LANGUAGES } from "./translations";

export const DEFAULT_LANGUAGE = "pt";

// Idioma mostrado para quem não fala nenhum dos três (hreflang x-default)
export const FALLBACK_LANGUAGE = "en";

export const SECTIONS = ["about", "projects", "certificates", "contact", "privacy"];

export const SLUGS = {
    pt: { about: "", projects: "projetos", certificates: "certificados", contact: "contato", privacy: "privacidade" },
    en: { about: "", projects: "projects", certificates: "certificates", contact: "contact", privacy: "privacy" },
    es: { about: "", projects: "proyectos", certificates: "certificados", contact: "contacto", privacy: "privacidad" },
};

export function pathFor(lang, section) {
    const slug = SLUGS[lang][section];
    return slug ? `/${lang}/${slug}` : `/${lang}`;
}

export function sectionFromSlug(lang, slug = "") {
    return SECTIONS.find((section) => SLUGS[lang]?.[section] === slug) ?? null;
}

// "/en/projects" -> { lang: "en", section: "projects" }
export function parsePath(pathname = "/") {
    const [, lang = "", slug = ""] = pathname.split("/");
    if (!SUPPORTED_LANGUAGES.includes(lang)) return { lang: null, section: null };
    return { lang, section: sectionFromSlug(lang, slug) };
}

export function isLanguage(value) {
    return SUPPORTED_LANGUAGES.includes(value);
}
