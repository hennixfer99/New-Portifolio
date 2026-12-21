import { createContext, useContext, useEffect, useMemo, useState } from "react";
import translations, { SUPPORTED_LANGUAGES } from "./translations";

const STORAGE_KEY = "lang";
const LanguageContext = createContext(null);

// Ordem de prioridade: ?lang=en na URL > escolha salva > idioma do navegador > inglês
function detectLanguage() {
    try {
        const fromUrl = new URLSearchParams(window.location.search).get("lang");
        if (SUPPORTED_LANGUAGES.includes(fromUrl)) return fromUrl;

        const saved = localStorage.getItem(STORAGE_KEY);
        if (SUPPORTED_LANGUAGES.includes(saved)) return saved;
    } catch (error) {
        // localStorage pode estar bloqueado (modo anônimo de alguns navegadores)
    }

    const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
    return SUPPORTED_LANGUAGES.includes(browser) ? browser : "en";
}

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState(detectLanguage);

    useEffect(() => {
        const t = translations[lang];

        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (error) {
            // sem persistência, segue só na sessão
        }

        document.documentElement.lang = t.htmlLang;
        document.title = t.meta.title;
        document
            .querySelector('meta[name="description"]')
            ?.setAttribute("content", t.meta.description);
    }, [lang]);

    const value = useMemo(
        () => ({ lang, setLang, t: translations[lang] }),
        [lang],
    );

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguage precisa estar dentro de <LanguageProvider>");
    }
    return context;
}
