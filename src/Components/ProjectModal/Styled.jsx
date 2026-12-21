import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
    from { opacity: 0; }
    to { opacity: 1; }
`;

const popIn = keyframes`
    from { opacity: 0; transform: scale(0.96) translateY(8px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
`;

export const Overlay = styled.div`
    position: fixed;
    inset: 0;
    z-index: 2000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    background-color: var(--overlay);
    backdrop-filter: blur(3px);
    animation: ${fadeIn} 0.2s ease;
`;

export const Dialog = styled.div`
    width: min(580px, 100%);
    max-height: calc(100vh - 32px);
    max-height: calc(100dvh - 32px);
    overflow-y: auto;
    padding: 20px 24px 24px;
    background-color: var(--modal-background);
    border: 1px solid var(--border-soft);
    border-radius: 16px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
    backdrop-filter: blur(8px);
    color: var(--black);
    animation: ${popIn} 0.25s ease;

    header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
    }

    h2 {
        margin: 0;
        font-size: 1.4rem;
    }

    .close {
        display: grid;
        place-items: center;
        flex: 0 0 auto;
        width: 38px;
        height: 38px;
        padding: 0;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--text-muted);
        cursor: pointer;
    }

    .close:hover {
        background-color: var(--hover-background);
        color: var(--black);
    }

    .close svg {
        width: 22px;
        height: 22px;
    }

    img {
        display: block;
        width: 100%;
        max-height: 220px;
        margin: 18px 0 4px;
        object-fit: contain;
        border-radius: 10px;
        background-color: var(--surface);
    }

    p {
        margin: 14px 0 0;
        font-size: 0.95rem;
        line-height: 1.6;
        color: var(--text-muted);
    }

    h3 {
        margin: 20px 0 10px;
        font-size: 1rem;
        font-weight: 600;
    }

    .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .tags li {
        padding: 4px 10px;
        border: 1px solid var(--border-soft);
        border-radius: 999px;
        font-size: 0.82rem;
    }

    .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 24px;
    }

    .actions a {
        flex: 1 1 160px;
        padding: 12px 16px;
        border: 1px solid var(--border-soft);
        border-radius: 10px;
        color: var(--black);
        font-weight: 600;
        text-align: center;
        text-decoration: none;
        transition:
            background-color 0.2s ease,
            border-color 0.2s ease;
    }

    .actions a:hover {
        border-color: var(--hover-border);
        background-color: var(--hover-background);
    }

    .actions a.primary {
        background-color: var(--black);
        border-color: var(--black);
        color: var(--header-color);
    }

    .actions a.primary:hover {
        opacity: 0.9;
    }

    a:focus-visible,
    button:focus-visible {
        outline: 2px solid #8f84c8;
        outline-offset: 2px;
    }

    @media (max-width: 480px) {
        padding: 16px 18px 20px;

        h2 {
            font-size: 1.2rem;
        }
    }
`;
