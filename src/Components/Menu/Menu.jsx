"use client";

import { useEffect } from "react";
import Link from "next/link";
import Container from "./Styled";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import SocialLinks from "../SocialLinks/SocialLinks";
import { useLanguage } from "../../i18n/LanguageContext";

// Menu lateral do celular: abre por cima da página, fecha no X,
// clicando fora, apertando Esc ou escolhendo uma página.
function Menu({ open, onClose, links }) {
    const { t } = useLanguage();

    useEffect(() => {
        if (!open) return undefined;

        const onKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };
        const previousOverflow = document.body.style.overflow;

        document.addEventListener("keydown", onKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [open, onClose]);

    return (
        <Container className={open ? "open" : ""} aria-hidden={!open}>
            <div className="backdrop" onClick={onClose} />
            <aside
                className="panel"
                role="dialog"
                aria-modal="true"
                aria-label={t.nav.menu}
            >
                <button
                    type="button"
                    className="close"
                    onClick={onClose}
                    aria-label={t.nav.menuClose}
                    tabIndex={open ? 0 : -1}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M6 6l12 12M18 6L6 18"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>

                <nav>
                    <ul>
                        {links.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    onClick={onClose}
                                    tabIndex={open ? 0 : -1}
                                    className={link.active ? "active" : undefined}
                                    aria-current={link.active ? "page" : undefined}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="footer">
                    <LanguageSwitcher />
                    <SocialLinks />
                </div>
            </aside>
        </Container>
    );
}

export default Menu;
