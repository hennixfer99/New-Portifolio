import styled from "styled-components";
import { useLanguage } from "../../i18n/LanguageContext";

const Button = styled.button`
    display: grid;
    place-items: center;
    flex: 0 0 auto;
    width: 40px;
    height: 40px;
    padding: 0;
    background-color: var(--surface);
    border: 1px solid var(--border-soft);
    border-radius: 999px;
    cursor: pointer;
    transition:
        border-color 0.25s ease,
        box-shadow 0.25s ease,
        transform 0.25s ease;

    &:hover {
        border-color: var(--hover-border);
        box-shadow: 0 0 0 3px rgba(189, 180, 220, 0.3);
    }

    &:active {
        transform: scale(0.96);
    }

    svg {
        width: 20px;
        height: 20px;
        display: block;
    }

    .sun {
        color: #f59f00;
    }

    .moon {
        color: #bdb4dc;
    }
`;

const rays = [
    [12, 1.5, 12, 4.5],
    [12, 19.5, 12, 22.5],
    [1.5, 12, 4.5, 12],
    [19.5, 12, 22.5, 12],
    [4.3, 4.3, 6.4, 6.4],
    [17.6, 17.6, 19.7, 19.7],
    [4.3, 19.7, 6.4, 17.6],
    [17.6, 6.4, 19.7, 4.3],
];

function ThemeToggle({ theme, onToggle }) {
    const { t } = useLanguage();
    const isDark = theme === "dark";

    return (
        <Button
            type="button"
            onClick={onToggle}
            aria-label={isDark ? t.theme.toLight : t.theme.toDark}
            title={isDark ? t.theme.toLight : t.theme.toDark}
            aria-pressed={isDark}
        >
            {isDark ? (
                <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        d="M20.8 13.6A8.8 8.8 0 1 1 10.4 3.2a7.2 7.2 0 1 0 10.4 10.4Z"
                        fill="currentColor"
                    />
                </svg>
            ) : (
                <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
                    <circle
                        cx="12"
                        cy="12"
                        r="4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    />
                    {rays.map(([x1, y1, x2, y2]) => (
                        <line
                            key={`${x1}-${y1}`}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    ))}
                </svg>
            )}
        </Button>
    );
}

export default ThemeToggle;
