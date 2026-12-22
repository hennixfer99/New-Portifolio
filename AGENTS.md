# Regras do projeto (para qualquer IA ou pessoa)

Este arquivo é a fonte única de regras do portfólio. `CLAUDE.md`, `GEMINI.md`,
`.cursorrules` e `.github/copilot-instructions.md` apenas apontam para cá.
Se uma regra mudar, mude **só aqui**.

Antes de qualquer alteração, leia este arquivo inteiro e o `README.md`.

## 1. Contexto

- Portfólio pessoal de Henrique Ferreira Mendes.
- Next.js 16 (App Router), React 19, styled-components 6, Jest.
- Next 16 renomeou `middleware` para `proxy` (`src/proxy.js`). Em dúvida sobre
  APIs do Next, consulte `node_modules/next/dist/docs` (versão instalada) antes
  de confiar em conhecimento prévio.
- Deploy: Vercel ou VPS via `Dockerfile` (`output: "standalone"`). Variável
  nova? Documente em `.env.example` e na tabela de deploy do `README.md`.
- Idiomas: `pt` (padrão do conteúdo), `en` (x-default para estrangeiros) e `es`.
- Textos ficam em `src/i18n/translations.js`; URLs em `src/i18n/routes.js`;
  dados em `src/data/`; páginas em `src/views/`; rotas em `src/app/[lang]/`.

## 2. Commits (obrigatório)

- **Uma modificação por commit.** Se a tarefa tem três mudanças, são três commits.
  Assim qualquer passo pode ser revertido com `git revert <hash>`.
- Autor e committer sempre: `Henrique Ferreira <Henriferreira99@gmail.com>`.
  Confira com `git config user.email` antes de commitar; se estiver diferente:
  `git config user.name "Henrique Ferreira"` e
  `git config user.email "Henriferreira99@gmail.com"` (no repositório).
- Mensagens em português, no padrão Conventional Commits:
  `feat:`, `fix:`, `refactor:`, `style:`, `docs:`, `test:`, `build:`, `chore:`, `perf:`.
- Antes de cada commit: `npm run build` e `npm test` precisam passar.
- Nunca fazer `push`, `--force`, `rebase` de histórico publicado ou apagar branch
  sem o Henrique pedir.
- Nunca commitar segredos (`.env*`, chaves de API). Variáveis públicas usam o
  prefixo `NEXT_PUBLIC_` e só podem conter dados não sensíveis.

## 3. SEO (sempre)

Toda mudança deve manter ou melhorar o SEO. Checklist:

- Conteúdo renderizado no servidor (SSG). Não esconder texto importante atrás
  de `useEffect`, `ssr: false` ou carregamento só no cliente.
- Cada página exporta `generateMetadata` usando `pageMetadata()` de
  `src/lib/seo.js`: título, descrição (até ~160 caracteres), canonical,
  `hreflang` dos 3 idiomas + `x-default`, Open Graph e Twitter.
- Página nova = slug traduzido em `routes.js` + textos em `meta.pages` nos 3
  idiomas. O `sitemap.js` e o `generateStaticParams` se atualizam sozinhos a
  partir de `SECTIONS` e `SLUGS`; confirme em `/sitemap.xml`.
- `<html lang>` correto por idioma (vem de `translations[lang].htmlLang`).
- Exatamente **um `<h1>` por página**, hierarquia de títulos sem pular níveis.
- Imagens com `next/image`, `alt` descritivo e traduzido (decorativas: `alt=""`).
- Links internos com `next/link`; links externos com `rel="noopener noreferrer"`.
- URLs antigas que mudarem ganham redirect permanente em `next.config.mjs`.
- Dados estruturados (`personJsonLd`) atualizados quando mudar cargo, empresa ou
  formação.
- Não bloquear nada útil no `robots.js`. Não usar `noindex` sem motivo.
- URL pública: `NEXT_PUBLIC_SITE_URL` (padrão em `src/lib/site.js`).

## 4. Internacionalização

- Todo texto visível existe nos 3 idiomas, inclusive `alt`, `aria-label`,
  títulos de metadata e mensagens de erro. Nada de texto fixo em componente.
- O teste `src/i18n/translations.test.js` garante que as chaves batem entre os
  idiomas; mantenha-o passando e amplie quando criar estruturas novas.
- Em espanhol não usar "Semi Senior". Cargo e nível só mudam com o Henrique
  pedindo.

## 5. Usabilidade e responsividade (revisar a cada mudança visual)

- Testar nas larguras 320, 375, 768, 1366 e 1920 px, nos temas claro e escuro,
  nos 3 idiomas (o espanhol costuma ter textos mais longos).
- Nada de rolagem horizontal. Use `min()`, `clamp()`, `%` e `fr`; evite larguras
  fixas e `100vh` (prefira `100dvh` ou `min-height`).
- Alvos de toque com pelo menos 44×44 px no mobile (mínimo absoluto 24×24 px).
- Estados de hover, foco, ativo e desabilitado visíveis.
- Modais: abrem por portal no `body`, fecham com Esc, clique fora e botão,
  travam a rolagem do fundo e devolvem o foco ao fechar.
- Sem mudança de layout ao carregar (CLS): imagens com tamanho definido.
- Trocar de idioma remonta o layout `[lang]` e o React limpa os atributos do
  `<html>`. Estado global de interface (tema etc.) vem do `localStorage` e é
  reaplicado em `useLayoutEffect` no `AppShell`; nunca use o `<html>` como
  fonte da verdade.

## 6. Acessibilidade (WCAG 2.2 nível AA)

- Contraste mínimo 4.5:1 para texto normal e 3:1 para texto grande e ícones,
  nos dois temas.
- Tudo operável só com teclado, em ordem lógica; foco sempre visível
  (`:focus-visible`), nunca `outline: none` sem substituto.
- HTML semântico primeiro (`button`, `nav`, `main`, `header`, `footer`); ARIA só
  quando o HTML não resolver. Botões só com ícone precisam de `aria-label`.
- Diálogos com `role="dialog"`, `aria-modal` e `aria-labelledby`.
- Respeitar `prefers-reduced-motion`: animações e o fundo de partículas param
  ou ficam estáticos.
- Não transmitir informação só por cor.
- Formulários: `label` associado a cada campo, erros descritos em texto e
  anunciados (`aria-live`), campos obrigatórios indicados.

## 7. LGPD e privacidade

- Coletar o mínimo necessário. O único dado pessoal coletado é o do formulário
  de contato (e-mail, assunto, mensagem), descrito em `/pt/privacidade`.
  Mudou o que é coletado? Atualize a política nos 3 idiomas.
- Armazenamento atual é só funcional: cookie `NEXT_LOCALE` (idioma) e
  `localStorage` `theme` (tema). Não precisam de consentimento e estão
  descritos na política de privacidade.
- Proibido adicionar analytics, pixels, chat de terceiros ou fontes externas
  (ex.: Google Fonts via CDN) sem banner de consentimento e atualização da
  política. Fontes devem ser locais (`next/font/local` ou `next/font/google`,
  que hospeda no próprio domínio).
- Formulário de contato (`src/views/Contact`, `src/app/api/contact`,
  regras em `src/lib/contact.js`):
  - finalidade explícita ("responder ao seu contato"), campos mínimos
    (e-mail, assunto, mensagem);
  - o assunto chega como `[Portfolio] <assunto>` (filtro no Gmail do Henrique);
    não remova o prefixo;
  - caixa de consentimento não marcada por padrão, com link para a política;
  - dados não são gravados em banco nem logs; seguem só por e-mail;
  - proteção contra spam sem rastrear o usuário (honeypot, limite de taxa);
  - chave do serviço de e-mail só no servidor (Route Handler ou Server Action),
    nunca no cliente.
- Política de privacidade nos 3 idiomas, com o e-mail do controlador
  (Henriferreira99@gmail.com) para pedidos do titular.

## 8. Performance

- Preferir Server Components; `"use client"` só onde há estado ou eventos.
- Imagens otimizadas (`next/image`, até ~200 KB, formato moderno quando possível).
- Remover arquivos não usados em `src/imgs` e `public`.
- Código pesado e não essencial com `next/dynamic`.

## 9. Próximos passos (roadmap)

Marque `[x]` ao concluir, cada item em seu próprio commit.

- [ ] Auditoria de acessibilidade completa (contraste nos dois temas, teclado,
      leitor de tela, foco do modal e do menu mobile).
- [x] Aba de contato que envia a mensagem do visitante para
      Henriferreira99@gmail.com (Route Handler + serviço de e-mail como Resend
      ou SMTP, chave em variável de ambiente; seguir a seção 7).
- [x] Política de privacidade (pt/en/es).
- [ ] Revisão LGPD completa (inclusive por um profissional da área).
- [ ] Fundo animado em máquinas fracas: respeitar `prefers-reduced-motion`,
      pausar com a aba oculta, reduzir partículas/FPS no mobile e em
      `navigator.hardwareConcurrency` baixo, trocar `loadFull` por `loadSlim`.
- [ ] Remover imagens não usadas e comprimir as grandes.

## 10. Como validar antes de entregar

```bash
npm run build   # precisa compilar sem erros nem avisos novos
npm test        # todos os testes passando
npm start       # conferir /pt, /en, /es, subpáginas, /sitemap.xml, /robots.txt
```

Verifique também: console do navegador sem erros de hidratação, as 5 larguras
da seção 5 e os dois temas.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
