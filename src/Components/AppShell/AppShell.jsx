"use client";

import { useLayoutEffect, useState } from "react";
import dynamic from "next/dynamic";
import Header from "../Header/Header";
import { consumeLanguageSwitch } from "../../i18n/languageTransition";

// O fundo animado só existe no navegador (usa canvas), então não entra no SSR
const Particle = dynamic(() => import("../Particles/Particles"), { ssr: false });

function readSavedTheme() {
    try {
        const saved = localStorage.getItem("theme");
        if (saved === "dark" || saved === "light") return saved;
    } catch (error) {
        // localStorage indisponível (modo privado, bloqueio)
    }
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "dark" || current === "light") return current;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function saveTheme(theme) {
    try {
        localStorage.setItem("theme", theme);
    } catch (error) {
        // sem persistência
    }
}

// Estrutura comum a todas as páginas: fundo, cabeçalho e área de conteúdo.
// Também controla o tema claro/escuro.
export default function AppShell({ children }) {
    // No servidor não sabemos o tema; o script do <head> aplica o certo
    // antes da primeira pintura e aqui o estado é sincronizado.
    const [theme, setTheme] = useState("light");

    // useLayoutEffect roda antes da tela ser pintada. Isso importa na troca
    // de idioma: o layout é remontado e o React limpa os atributos do <html>
    // (inclusive data-theme). Reaplicar aqui evita o "pisca" e o reset do tema.
    // A fonte da verdade é o localStorage, nunca o atributo do <html>.
    useLayoutEffect(() => {
        const root = document.documentElement;
        const saved = readSavedTheme();
        root.setAttribute("data-theme", saved);
        setTheme(saved);

        if (!consumeLanguageSwitch()) return undefined;
        root.classList.add("lang-enter");
        const timeoutId = window.setTimeout(() => root.classList.remove("lang-enter"), 1200);
        return () => window.clearTimeout(timeoutId);
    }, []);

    function toggleTheme() {
        const root = document.documentElement;
        const next = theme === "light" ? "dark" : "light";

        root.classList.add("theme-transition");
        root.setAttribute("data-theme", next);
        saveTheme(next);
        setTheme(next);
        window.setTimeout(() => root.classList.remove("theme-transition"), 450);
    }

    return (
        <>
            <Particle />
            <Header theme={theme} toggleTheme={toggleTheme} />
            <main className="content">{children}</main>
        </>
    );
}
