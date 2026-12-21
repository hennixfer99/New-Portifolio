import { NextResponse } from "next/server";
import { SUPPORTED_LANGUAGES } from "./i18n/translations";

const FALLBACK = "en";
const COOKIE = "NEXT_LOCALE";

// Escolhe o idioma de quem chega sem idioma na URL (ex.: "/"):
// cookie da última escolha > idiomas do navegador (Accept-Language) > inglês
function pickLanguage(request) {
    const saved = request.cookies.get(COOKIE)?.value;
    if (SUPPORTED_LANGUAGES.includes(saved)) return saved;

    const header = request.headers.get("accept-language") || "";
    const preferred = header
        .split(",")
        .map((part) => {
            const [tag, q] = part.trim().split(";q=");
            return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
        })
        .sort((a, b) => b.q - a.q)
        .find(({ lang }) => SUPPORTED_LANGUAGES.includes(lang));

    return preferred ? preferred.lang : FALLBACK;
}

export function proxy(request) {
    const { pathname } = request.nextUrl;
    const hasLanguage = SUPPORTED_LANGUAGES.some(
        (lang) => pathname === `/${lang}` || pathname.startsWith(`/${lang}/`),
    );
    if (hasLanguage) return;

    const url = request.nextUrl.clone();
    url.pathname = `/${pickLanguage(request)}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
}

export const config = {
    // Ignora arquivos internos do Next, a API e qualquer arquivo com extensão
    // (imagens, favicon, robots.txt, sitemap.xml, manifest.json...)
    matcher: ["/((?!_next|api|.*\\..*).*)"],
};
