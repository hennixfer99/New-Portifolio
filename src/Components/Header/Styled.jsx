import styled from "styled-components";

const Container = styled.header`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    height: var(--header-height);
    background-color: var(--header-color);
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);

    .desktop {
        display: flex;
        align-items: center;
        gap: 32px;
        height: 100%;
        max-width: 1100px;
        margin: 0 auto;
        padding: 0 24px;
    }

    .logo-link {
        display: block;
        flex: 0 0 auto;
        border-radius: 12px;
    }

    .logo {
        display: block;
        width: 44px;
        height: 40px;
        border: 1px solid var(--border-strong);
        border-radius: 12px;
    }

    .links {
        display: flex;
        flex: 1;
        gap: 28px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .links a {
        display: inline-block;
        padding: 6px 0;
        color: var(--text-muted);
        font-size: 1.05rem;
        text-decoration: none;
        border-bottom: 2px solid transparent;
        transition:
            color 0.2s ease,
            border-color 0.2s ease;
    }

    .links a:hover {
        color: var(--black);
    }

    .links a.active {
        color: var(--black);
        font-weight: 600;
        border-bottom-color: var(--border-strong);
    }

    .actions {
        display: flex;
        align-items: center;
        gap: 14px;
    }

    .mobile-bar {
        display: none;
    }

    .menu-button {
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

    .menu-button svg {
        width: 26px;
        height: 26px;
    }

    a:focus-visible,
    button:focus-visible {
        outline: 2px solid #8f84c8;
        outline-offset: 2px;
    }

    @media (max-width: 860px) {
        .desktop {
            display: none;
        }

        .mobile-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 100%;
            padding: 0 16px;
        }
    }
`;

export default Container;
