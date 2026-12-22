"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Container from "./Styled";
import Menu from "../Menu/Menu";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import SocialLinks from "../SocialLinks/SocialLinks";
import logo from "../../imgs/logo-hf-background.svg";
import { useLanguage } from "../../i18n/LanguageContext";
import { pathFor } from "../../i18n/routes";

function Header({ theme, toggleTheme }) {
    const { t, lang } = useLanguage();
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = useCallback(() => setMenuOpen(false), []);

    const links = [
        { href: pathFor(lang, "about"), label: t.nav.about },
        { href: pathFor(lang, "projects"), label: t.nav.projects },
        { href: pathFor(lang, "certificates"), label: t.nav.qualifications },
        { href: pathFor(lang, "contact"), label: t.nav.contact },
    ].map((link) => ({ ...link, active: pathname === link.href }));

    const logoLink = (
        <Link href={pathFor(lang, "about")} className="logo-link" aria-label={t.nav.home}>
            <Image className="logo" src={logo} alt="" width={44} height={40} priority />
        </Link>
    );

    return (
        <Container>
            {/* Desktop e tablet largo */}
            <nav className="desktop" aria-label={t.nav.menu}>
                {logoLink}
                <ul className="links">
                    {links.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={link.active ? "active" : undefined}
                                aria-current={link.active ? "page" : undefined}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="actions">
                    <LanguageSwitcher />
                    <ThemeToggle theme={theme} onToggle={toggleTheme} />
                    <SocialLinks />
                </div>
            </nav>

            {/* Celular e tablet estreito */}
            <div className="mobile-bar">
                <button
                    type="button"
                    className="menu-button"
                    onClick={() => setMenuOpen(true)}
                    aria-label={t.nav.menuOpen}
                    aria-expanded={menuOpen}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M4 6h16M4 12h16M4 18h16"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>
                {logoLink}
                <ThemeToggle theme={theme} onToggle={toggleTheme} />
            </div>

            <Menu open={menuOpen} onClose={closeMenu} links={links} />
        </Container>
    );
}

export default Header;
