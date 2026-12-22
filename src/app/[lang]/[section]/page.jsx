import { notFound } from "next/navigation";
import Projects from "../../../views/Projects/Projects";
import Qualifications from "../../../views/Qualifications/Qualifications";
import Contact from "../../../views/Contact/Contact";
import Privacy from "../../../views/Privacy/Privacy";
import { SUPPORTED_LANGUAGES } from "../../../i18n/translations";
import { SLUGS, sectionFromSlug } from "../../../i18n/routes";
import { pageMetadata } from "../../../lib/seo";

const PAGES = {
    projects: Projects,
    certificates: Qualifications,
    contact: Contact,
    privacy: Privacy,
};

// Gera todas as combinações idioma + slug traduzido:
// /pt/projetos, /en/projects, /es/proyectos, /pt/certificados...
export function generateStaticParams() {
    return SUPPORTED_LANGUAGES.flatMap((lang) =>
        Object.keys(PAGES).map((section) => ({
            lang,
            section: SLUGS[lang][section],
        })),
    );
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
    const { lang, section } = await params;
    const key = sectionFromSlug(lang, section);
    return key ? pageMetadata(lang, key) : {};
}

export default async function SectionPage({ params }) {
    const { lang, section } = await params;
    const Page = PAGES[sectionFromSlug(lang, section)];
    if (!Page) notFound();

    return <Page />;
}
