import styled from "styled-components";

// Painel padrão das páginas. Antes cada página repetia esse estilo com
// altura fixa em vh, o que cortava o conteúdo em telas baixas e no celular.
// Agora a altura acompanha o conteúdo e a página rola normalmente.
const PageCard = styled.section`
    width: min(1100px, calc(100% - 32px));
    margin: calc(var(--header-height) + 32px) auto 40px;
    padding: clamp(20px, 4vw, 48px);
    background-color: var(--modal-background);
    border: 1px solid var(--border-soft);
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
    backdrop-filter: blur(2px);

    h1,
    h2 {
        color: var(--black);
    }

    @media (max-width: 600px) {
        margin-top: calc(var(--header-height) + 16px);
        margin-bottom: 24px;
        border-radius: 12px;
    }
`;

export default PageCard;
