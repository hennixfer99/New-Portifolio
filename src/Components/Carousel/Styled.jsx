import styled from "styled-components";

const Container = styled.div`
    .stage {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .embla {
        flex: 1;
        min-width: 0;
        overflow: hidden;
    }

    .embla__container {
        display: flex;
        touch-action: pan-y pinch-zoom;
    }

    .embla__slide {
        flex: 0 0 100%;
        min-width: 0;
        margin: 0;
        padding: 8px 4px 12px;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
    }

    .embla__slide img {
        display: block;
        width: auto;
        height: auto;
        max-width: 100%;
        max-height: min(55vh, 480px);
        object-fit: contain;
        border-radius: 10px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
        user-select: none;
    }

    figcaption h2 {
        margin: 22px 0 6px;
        font-size: 1.2rem;
    }

    figcaption p {
        max-width: 560px;
        margin: 0 auto;
        color: var(--text-muted);
        line-height: 1.5;
    }

    .nav {
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        width: 42px;
        height: 42px;
        padding: 0;
        border: 1px solid var(--scrollbar-border);
        border-radius: 999px;
        background-color: var(--scrollbar-thumb);
        cursor: pointer;
        transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
    }

    .nav:hover {
        transform: scale(1.06);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
    }

    .arrow {
        display: block;
        width: 10px;
        height: 10px;
        border-right: 2px solid #1d2126;
        border-bottom: 2px solid #1d2126;
    }

    .arrow.left {
        transform: rotate(135deg);
        margin-left: 4px;
    }

    .arrow.right {
        transform: rotate(-45deg);
        margin-right: 4px;
    }

    .dots {
        display: flex;
        justify-content: center;
        gap: 4px;
        margin-top: 16px;
    }

    /* Área de toque de 24px, bolinha visual de 8px */
    .dot {
        position: relative;
        width: 24px;
        height: 24px;
        padding: 0;
        border: none;
        background: transparent;
        cursor: pointer;
    }

    .dot::before {
        content: "";
        position: absolute;
        top: 50%;
        left: 50%;
        width: 8px;
        height: 8px;
        border: 1px solid var(--scrollbar-border);
        border-radius: 999px;
        transform: translate(-50%, -50%);
        transition:
            width 0.2s ease,
            height 0.2s ease,
            background-color 0.2s ease;
    }

    .dot.is-selected::before {
        width: 12px;
        height: 12px;
        background-color: var(--scrollbar-thumb);
    }

    button:focus-visible {
        outline: 2px solid #8f84c8;
        outline-offset: 2px;
    }

    @media (max-width: 600px) {
        .stage {
            gap: 6px;
        }

        .nav {
            width: 32px;
            height: 32px;
        }

        .arrow {
            width: 8px;
            height: 8px;
        }

        figcaption h2 {
            font-size: 1.05rem;
        }

        figcaption p {
            font-size: 0.9rem;
        }
    }
`;

export default Container;
