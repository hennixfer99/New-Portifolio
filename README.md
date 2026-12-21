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
