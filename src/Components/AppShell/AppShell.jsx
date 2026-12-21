"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Header from "../Header/Header";

// O fundo animado só existe no navegador (usa canvas), então não entra no SSR
const Particle = dynamic(() => import("../Particles/Particles"), { ssr: false });

// Estrutura comum a todas as páginas: fundo, cabeçalho e área de conteúdo.
// Também controla o tema claro/escuro.
export default function AppShell({ children }) {
    // O tema real já foi aplicado no <html> pelo script do layout;
    // aqui só sincronizamos o estado depois que a página carrega.
    const [theme, setTheme] = useState("light");
    const [ready, setReady] = useState(false);

    useEffect(() => {
        setTheme(document.documentElement.getAttribute("data-theme") || "light");
        setReady(true);
    }, []);

    useEffect(() => {
        if (!ready) return undefined;
        const root = document.documentElement;

        root.classList.add("theme-transition");
        root.setAttribute("data-theme", theme);
        try {
            localStorage.setItem("theme", theme);
        } catch (error) {
            // sem persistência
        }

        const timeoutId = window.setTimeout(() => {
            root.classList.remove("theme-transition");
        }, 450);

        return () => window.clearTimeout(timeoutId);
    }, [theme, ready]);

    function toggleTheme() {
        setTheme((previous) => (previous === "light" ? "dark" : "light"));
    }

    return (
        <>
            <Particle />
            <Header theme={theme} toggleTheme={toggleTheme} />
            <main className="content">{children}</main>
        </>
    );
}
