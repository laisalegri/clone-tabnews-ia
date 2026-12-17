# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://www.tabnews.com.br) (site brasileiro de conteúdos e discussões sobre tecnologia), construído com a ajuda de agentes de IA.

## Stack

- Next.js com App Router (diretório `app/`)
- React
- JavaScript (sem TypeScript)

As versões exatas estão no `package.json`.

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — sobe o build de produção
- `npm run services:up` — sobe o Postgres local no Docker (credenciais no `.env.development`)
- `npm run services:down` — derruba o Postgres local
- `npm test` — sobe o Postgres, faz o build e roda os testes

## Convenções

- Idioma do projeto, da interface e dos commits: português (pt-BR)

## Testes

- Toda rota (página ou API) precisa de um teste E2E em `tests/integration/`, espelhando o caminho da rota (ex.: `GET /api/v1/status` → `tests/integration/api/v1/status/get.test.js`).
- O teste E2E acessa o servidor e o banco de verdade: faz requisições HTTP ao servidor que o `tests/global-setup.js` sobe, e esse servidor fala com o Postgres do Docker. Não use mocks do servidor nem do banco.
