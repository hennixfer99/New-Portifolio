"use client";

import { createContext, useContext, useMemo } from "react";
import translations from "./translations";

const LanguageContext = createContext(null);

// O idioma vem da URL (/pt, /en, /es), resolvido no servidor pelo layout.
// Este contexto só repassa o idioma e os textos para os componentes de cliente.
export function LanguageProvider({ lang, children }) {
    const value = useMemo(() => ({ lang, t: translations[lang] }), [lang]);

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
