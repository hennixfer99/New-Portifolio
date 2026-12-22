import { SUPPORTED_LANGUAGES } from "../i18n/translations";
import { SECTIONS, pathFor } from "../i18n/routes";
import { languageAlternates } from "../lib/seo";
import { SITE_URL } from "../lib/site";

// /sitemap.xml com todas as páginas nos 3 idiomas e o hreflang de cada uma.
// Páginas novas entram aqui automaticamente ao serem adicionadas em i18n/routes.js.
const PRIORITY = { about: 1, privacy: 0.3 };

export default function sitemap() {
    return SUPPORTED_LANGUAGES.flatMap((lang) =>
        SECTIONS.map((section) => ({
            url: SITE_URL + pathFor(lang, section),
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: PRIORITY[section] ?? 0.8,
            alternates: { languages: languageAlternates(section, true) },
        })),
    );
}
