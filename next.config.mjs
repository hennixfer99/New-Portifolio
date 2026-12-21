/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    compiler: {
        styledComponents: true,
    },
    // Endereços antigos (versão em React puro) redirecionam de forma permanente
    // para os novos, preservando links já compartilhados e o ranking no Google.
    async redirects() {
        return [
            { source: "/sobre", destination: "/pt", permanent: true },
            { source: "/projetos", destination: "/pt/projetos", permanent: true },
            { source: "/qualificacoes", destination: "/pt/certificados", permanent: true },
        ];
    },
};

export default nextConfig;
