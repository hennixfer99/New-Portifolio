import styled from "styled-components";
import PageCard from "../../Components/PageCard/PageCard";

const Container = styled(PageCard)`
    .intro {
        display: grid;
        grid-template-columns: minmax(200px, 280px) 1fr;
        gap: clamp(24px, 5vw, 56px);
        align-items: center;
    }

    .profile {
        text-align: center;
    }

    .photo {
        display: block;
        width: 100%;
        max-width: 280px;
        height: auto;
        aspect-ratio: 4 / 5;
        margin: 0 auto;
        object-fit: cover;
        border: 1px solid var(--border-soft);
        border-radius: 20px;
        background-color: var(--avatar-background);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.3);
    }

    h1 {
        margin: 18px 0 4px;
        font-size: 1.35rem;
    }

    .role {
        margin: 0;
        color: var(--text-muted);
        font-weight: 600;
        letter-spacing: 0.02em;
    }

    .about h2,
    .skills h2 {
        margin: 0 0 14px;
        font-size: 1.4rem;
    }

    .about p {
        margin: 0 0 14px;
        font-size: 1rem;
        line-height: 1.7;
        color: var(--black);
    }

    .about p:last-child {
        margin-bottom: 0;
    }

    .skills {
        margin-top: clamp(28px, 5vw, 48px);
        padding-top: clamp(20px, 3vw, 32px);
        border-top: 1px solid var(--border-soft);
    }

    .tech-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
        gap: 10px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .tech-grid a {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        height: 100%;
        padding: 12px 6px;
        border: 1px solid transparent;
        border-radius: 12px;
        color: var(--black);
        font-size: 0.85rem;
        text-align: center;
        text-decoration: none;
        transition:
            border-color 0.2s ease,
            background-color 0.2s ease,
            transform 0.2s ease;
    }

    .tech-grid a:hover {
        border-color: #bdb4dc;
        background-color: var(--hover-background);
        transform: translateY(-2px);
    }

    .tech-grid a:focus-visible {
        outline: 2px solid #8f84c8;
        outline-offset: 2px;
    }

    .tech-grid img {
        width: 44px;
        height: 44px;
        object-fit: contain;
    }

    /* No escuro, ícones pretos/azul-marinho (React, Git, Figma...) sumiam no fundo */
    [data-theme="dark"] & .tech-grid img {
        padding: 5px;
        border-radius: 10px;
        background-color: #e9ecef;
    }

    @media (max-width: 860px) {
        .intro {
            grid-template-columns: 1fr;
        }

        .photo {
            max-width: 220px;
        }

        .about h2 {
            text-align: center;
        }
    }

    @media (max-width: 480px) {
        .photo {
            max-width: 180px;
        }

        .about p {
            font-size: 0.95rem;
        }

        .tech-grid {
            grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
            gap: 6px;
        }

        .tech-grid img {
            width: 36px;
            height: 36px;
        }

        .tech-grid a {
            font-size: 0.78rem;
        }
    }
`;

export default Container;
