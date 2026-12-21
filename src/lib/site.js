// Endereço público do site, usado em canonical, hreflang, sitemap e Open Graph.
// Se trocar de domínio, defina NEXT_PUBLIC_SITE_URL na Vercel (sem barra no final).
export const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-henrique-f.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Henrique Ferreira Mendes";

export const PROFILES = {
    github: "https://github.com/hennixfer99",
    linkedin: "https://www.linkedin.com/in/henrique-ferreira-mendes-0012451b2/",
};
