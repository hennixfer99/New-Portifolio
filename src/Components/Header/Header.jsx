import { useCallback, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Container from "./Styled";
import Menu from "../Menu/Menu";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import SocialLinks from "../SocialLinks/SocialLinks";
import logo from "../../imgs/logo-hf-background.svg";
import { useLanguage } from "../../i18n/LanguageContext";

function Header({ theme, toggleTheme }) {
    const { t } = useLanguage();
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = useCallback(() => setMenuOpen(false), []);

    // O NavLink já marca o link da rota atual com a classe "active"
    const links = [
        { to: "/sobre", label: t.nav.about },
        { to: "/projetos", label: t.nav.projects },
        { to: "/qualificacoes", label: t.nav.qualifications },
    ];

    const logoLink = (
        <Link to="/sobre" className="logo-link" aria-label={t.nav.home}>
            <img className="logo" src={logo} alt="" />
        </Link>
    );

    return (
        <Container>
            {/* Desktop e tablet largo */}
            <nav className="desktop" aria-label={t.nav.menu}>
                {logoLink}
                <ul className="links">
                    {links.map((link) => (
                        <li key={link.to}>
                            <NavLink to={link.to}>{link.label}</NavLink>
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
