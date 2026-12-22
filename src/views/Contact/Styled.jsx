import styled from "styled-components";
import PageCard from "../../Components/PageCard/PageCard";

const Container = styled(PageCard)`
    max-width: 720px;

    h1 {
        margin: 0 0 8px;
        font-size: 1.6rem;
    }

    .intro {
        margin: 0 0 28px;
        color: var(--text-muted);
        line-height: 1.6;
    }

    form {
        display: grid;
        gap: 20px;
    }

    .field {
        position: relative;
        display: grid;
        gap: 6px;
    }

    label {
        color: var(--black);
        font-weight: 600;
        font-size: 0.95rem;
    }

    .req {
        color: var(--text-muted);
        font-weight: 400;
        font-size: 0.85rem;
    }

    input[type="email"],
    input[type="text"],
    textarea {
        width: 100%;
        min-height: 44px;
        padding: 10px 12px;
        font: inherit;
        color: var(--black);
        background-color: var(--surface);
        border: 1px solid var(--border-soft);
        border-radius: 10px;
        transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease;
    }

    textarea {
        resize: vertical;
        min-height: 160px;
        line-height: 1.5;
    }

    input:hover,
    textarea:hover {
        border-color: var(--hover-border);
    }

    input:focus-visible,
    textarea:focus-visible {
        outline: none;
        border-color: #8f84c8;
        box-shadow: 0 0 0 3px rgba(143, 132, 200, 0.45);
    }

    [aria-invalid="true"] {
        border-color: var(--danger) !important;
    }

    .counter {
        justify-self: end;
        color: var(--text-muted);
        font-size: 0.8rem;
    }

    .field-error {
        margin: 0;
        color: var(--danger);
        font-size: 0.88rem;
        font-weight: 600;
    }

    .consent {
        grid-template-columns: auto 1fr;
        align-items: start;
        column-gap: 10px;

        input {
            width: 22px;
            height: 22px;
            margin: 1px 0 0;
            accent-color: #8f84c8;
            cursor: pointer;
        }

        input:focus-visible {
            outline: 2px solid #8f84c8;
            outline-offset: 2px;
        }

        label {
            font-weight: 400;
            line-height: 1.5;
            cursor: pointer;
        }

        a {
            color: inherit;
            font-weight: 600;
            text-decoration: underline;
            text-underline-offset: 2px;
        }

        .field-error {
            grid-column: 1 / -1;
        }
    }

    /* fora da tela, mas ainda no formulário (robôs preenchem) */
    .honeypot {
        position: absolute;
        left: -9999px;
        width: 1px;
        height: 1px;
        overflow: hidden;
    }

    button[type="submit"] {
        justify-self: start;
        min-height: 48px;
        padding: 12px 28px;
        font: inherit;
        font-weight: 700;
        color: var(--header-color);
        background-color: var(--black);
        border: 0;
        border-radius: 999px;
        cursor: pointer;
        transition:
            transform 0.2s ease,
            opacity 0.2s ease;
    }

    button[type="submit"]:hover {
        transform: translateY(-1px);
    }

    button[type="submit"]:focus-visible {
        outline: 3px solid #8f84c8;
        outline-offset: 3px;
    }

    button[type="submit"]:disabled {
        opacity: 0.6;
        cursor: wait;
        transform: none;
    }

    .status {
        min-height: 1.5em;
        margin: 0;
        font-weight: 600;
        line-height: 1.5;
    }

    .status.success {
        color: var(--success);
    }

    .status.error {
        color: var(--danger);
    }

    @media (max-width: 480px) {
        button[type="submit"] {
            justify-self: stretch;
        }
    }
`;

export default Container;
