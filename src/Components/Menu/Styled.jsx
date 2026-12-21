import styled from "styled-components";

const Container = styled.div`
    position: fixed;
    inset: 0;
    z-index: 1500;
    visibility: hidden;
    pointer-events: none;
    transition: visibility 0s linear 0.3s;

    &.open {
        visibility: visible;
        pointer-events: auto;
        transition-delay: 0s;
    }

    .backdrop {
        position: absolute;
        inset: 0;
        background-color: var(--overlay-strong);
        backdrop-filter: blur(3px);
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    &.open .backdrop {
        opacity: 1;
    }

    .panel {
        position: absolute;
        top: 0;
        left: 0;
        display: flex;
        flex-direction: column;
        width: min(300px, 85vw);
        height: 100%;
        padding: 16px 20px 28px;
        overflow-y: auto;
        background-color: var(--surface);
        box-shadow: 4px 0 24px rgba(0, 0, 0, 0.4);
        transform: translateX(-100%);
        transition: transform 0.3s ease;
    }

    &.open .panel {
        transform: translateX(0);
    }

    .close {
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        padding: 0;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--black);
        cursor: pointer;
    }

    .close svg {
        width: 24px;
        height: 24px;
    }

    nav ul {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 24px 0;
        padding: 0;
        list-style: none;
    }

    nav a {
        display: block;
        padding: 12px 10px;
        border-radius: 10px;
        color: var(--text-muted);
        font-size: 1.2rem;
        font-weight: 600;
        text-decoration: none;
    }

    nav a.active {
        color: var(--black);
        background-color: var(--hover-background);
    }

    .footer {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 18px;
        margin-top: auto;
    }

    a:focus-visible,
    button:focus-visible {
        outline: 2px solid #8f84c8;
        outline-offset: 2px;
    }
`;

export default Container;
