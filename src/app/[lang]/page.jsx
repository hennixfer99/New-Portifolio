import Homepage from "../../views/Homepage/Homepage";
import { pageMetadata, personJsonLd } from "../../lib/seo";

export async function generateMetadata({ params }) {
    const { lang } = await params;
    return pageMetadata(lang, "about");
}

// Página inicial de cada idioma (/pt, /en, /es) = "Sobre mim"
export default async function AboutPage({ params }) {
    const { lang } = await params;

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(personJsonLd(lang)).replace(/</g, "\\u003c"),
                }}
            />
            <Homepage />
        </>
    );
}
