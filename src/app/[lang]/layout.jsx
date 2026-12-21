import { notFound } from "next/navigation";
import "../globals.css";
import StyledComponentsRegistry from "../../lib/registry";
import { LanguageProvider } from "../../i18n/LanguageContext";
import translations, { SUPPORTED_LANGUAGES } from "../../i18n/translations";
import AppShell from "../../Components/AppShell/AppShell";
import { SITE_NAME, SITE_URL } from "../../lib/site";

// Gera /pt, /en e /es estaticamente; qualquer outro idioma vira 404
export function generateStaticParams() {
    return SUPPORTED_LANGUAGES.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
    const { lang } = await params;
    const t = translations[lang];

    return {
        metadataBase: new URL(SITE_URL),
        title: { default: t.meta.title, template: `%s | ${SITE_NAME}` },
        description: t.meta.description,
        applicationName: SITE_NAME,
        authors: [{ name: SITE_NAME, url: SITE_URL }],
        creator: SITE_NAME,
        icons: { icon: "/favicon.svg", apple: "/logo192.png" },
        manifest: "/manifest.json",
        robots: { index: true, follow: true },
    };
}

export const viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#dee2e6" },
        { media: "(prefers-color-scheme: dark)", color: "#2b3036" },
    ],
};

// Aplica o tema salvo antes da primeira pintura (evita piscar claro -> escuro)
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;

export default async function RootLayout({ children, params }) {
    const { lang } = await params;
    if (!SUPPORTED_LANGUAGES.includes(lang)) notFound();

    return (
        <html lang={translations[lang].htmlLang} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body>
                <StyledComponentsRegistry>
                    <LanguageProvider lang={lang}>
                        <AppShell>{children}</AppShell>
                    </LanguageProvider>
                </StyledComponentsRegistry>
            </body>
        </html>
    );
}
