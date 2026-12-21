/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // Gera .next/standalone: um servidor Node enxuto, usado pelo Dockerfile
    // para rodar o site numa VPS. Não atrapalha o deploy na Vercel.
    output: "standalone",
    // A imagem de compartilhamento lê a foto do disco em tempo de execução;
    // garante que ela vá junto no pacote standalone.
    outputFileTracingIncludes: {
        "/[lang]/opengraph-image": ["./src/imgs/henrique.jpg"],
    },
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
