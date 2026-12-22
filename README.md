# Portfólio · Henrique Ferreira Mendes

Portfólio pessoal em **Next.js (App Router)**, com versões em português, inglês e espanhol.

| Idioma | Sobre | Projetos | Certificados |
| --- | --- | --- | --- |
| Português | `/pt` | `/pt/projetos` | `/pt/certificados` |
| English | `/en` | `/en/projects` | `/en/certificates` |
| Español | `/es` | `/es/proyectos` | `/es/certificados` |

Quem acessa `/` é redirecionado para o idioma do navegador. Os endereços antigos
(`/sobre`, `/projetos`, `/qualificacoes`) redirecionam de forma permanente para os novos.

## Rodando o projeto

Requer **Node.js 20.9 ou superior** ([download](https://nodejs.org/pt/download)).

```bash
npm install
npm run dev      # ambiente de desenvolvimento em http://localhost:3000
npm run build    # build de produção
npm start        # sobe o build de produção
npm test         # testes (traduções e rotas)
```

> No Windows, se o PowerShell bloquear scripts, rode
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` uma vez.

## Deploy em VPS com Docker

O site também roda na Vercel sem mudança nenhuma. Para a VPS:

```bash
cp .env.example .env        # ajuste NEXT_PUBLIC_SITE_URL com o seu domínio
docker compose up -d --build
```

O container responde em `127.0.0.1:3000` (ou na `PORT` do `.env`). Coloque um
proxy reverso com HTTPS na frente (Caddy ou Nginx + Certbot). Exemplo com Caddy:

```
hennix.com.br {
    reverse_proxy 127.0.0.1:3000
}
```

| Variável | Obrigatória | Para que serve |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | sim | Domínio público com `https`, sem barra no final. Entra no build (canonical, hreflang, sitemap, Open Graph); mudou o domínio, rode o build de novo. |
| `PORT` | não (3000) | Porta da VPS onde o container escuta. |
| `SMTP_HOST` | sim, para o contato | Servidor SMTP. Gmail: `smtp.gmail.com` |
| `SMTP_PORT` | não (465) | Porta SMTP. 465 com SSL ou 587 com STARTTLS |
| `SMTP_SECURE` | não | `true` para 465, `false` para 587 |
| `SMTP_USER` | sim, para o contato | Conta que envia, ex.: `Henriferreira99@gmail.com` |
| `SMTP_PASS` | sim, para o contato | Senha de app do Gmail (não é a senha normal) |
| `CONTACT_TO` | não | Quem recebe as mensagens (padrão: Henriferreira99@gmail.com) |
| `CONTACT_FROM` | não | Remetente (padrão: `SMTP_USER`) |

As variáveis `SMTP_*` e `CONTACT_*` são lidas quando o servidor roda, então
basta cadastrá-las no ambiente (no Easypanel, aba Environment) e reiniciar;
não precisa de novo build. As mensagens chegam com o assunto
`[Portfolio] <assunto digitado>` e o "Responder" vai direto para o visitante.

Atualizar depois de um `git pull`: `docker compose up -d --build`.

## Estrutura

```
src/
  app/[lang]/            rotas (layout, página inicial e [section] para as demais)
  proxy.js               redireciona "/" para o idioma do visitante
  i18n/                  textos (translations.js) e mapa de URLs (routes.js)
  data/                  projetos, certificados e tecnologias
  views/                 conteúdo de cada página
  Components/            componentes reutilizáveis
  lib/registry.jsx       styled-components com renderização no servidor
```

## Regras para quem for mexer (pessoas ou IA)

Leia o [AGENTS.md](AGENTS.md) antes de alterar qualquer coisa: SEO, i18n,
acessibilidade, LGPD, responsividade e o padrão de um commit por modificação.
