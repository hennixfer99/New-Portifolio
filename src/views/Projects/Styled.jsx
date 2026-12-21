import styled from "styled-components";
import PageCard from "../../Components/PageCard/PageCard";

const Container = styled(PageCard)`
    .group + .group {
        margin-top: clamp(28px, 5vw, 44px);
    }

    h2 {
        margin: 0 0 18px;
        font-size: 1.4rem;
    }

    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 16px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .card {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        width: 100%;
        height: 100%;
        padding: 0;
        overflow: hidden;
        border: 1px solid var(--border-soft);
        border-radius: 14px;
        background-color: var(--surface);
        color: var(--black);
        font: inherit;
        text-align: left;
        cursor: pointer;
        transition:
            transform 0.2s ease,
            box-shadow 0.2s ease,
            border-color 0.2s ease;
    }

    .card:hover {
        transform: translateY(-3px);
        border-color: var(--hover-border);
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);
    }

    .card:focus-visible {
        outline: 2px solid #8f84c8;
        outline-offset: 2px;
    }

    .thumb {
        display: block;
        flex: 0 0 auto;
        width: 100%;
        height: 140px;
        padding: 12px;
        background-color: var(--modal-background);
        border-bottom: 1px solid var(--border-soft);
    }

    .thumb-inner {
        position: relative;
        display: block;
        width: 100%;
        height: 100%;
    }

    .thumb img {
        object-fit: contain;
        border-radius: 6px;
    }

    .name {
        padding: 14px 16px 2px;
        font-size: 1.05rem;
        font-weight: 600;
    }

    .stack {
        padding: 0 16px 16px;
        color: var(--text-muted);
        font-size: 0.85rem;
    }

    @media (max-width: 480px) {
        .grid {
            grid-template-columns: 1fr;
            gap: 12px;
        }

        .thumb {
            height: 120px;
        }
    }
`;

export default Container;
