import "./App.css";
import { useEffect, useState } from "react";
import Header from "./Components/Header/Header";
import Particle from "./Components/Particles/Particles";
import Routes from "./routes/route";

// Tema salvo > preferência do sistema > claro
function getInitialTheme() {
    try {
        const saved = localStorage.getItem("theme");
        if (saved === "dark" || saved === "light") return saved;
    } catch (error) {
        // localStorage indisponível
    }

    return window.matchMedia?.("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
}

function App() {
    const [theme, setTheme] = useState(getInitialTheme);

    useEffect(() => {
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
    }, [theme]);

    function toggleTheme() {
        setTheme((previous) => (previous === "light" ? "dark" : "light"));
    }

    return (
        <>
            {/* Fundo animado renderizado uma vez só (antes cada página criava o seu) */}
            <Particle />
            <Header theme={theme} toggleTheme={toggleTheme} />
            <main className="content">
                <Routes />
            </main>
        </>
    );
}

export default App;
