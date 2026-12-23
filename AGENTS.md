# AGENTS.md

## Projeto

Clone do [TabNews](https://tabnews.com.br), feito como projeto do [curso.dev](https://curso.dev) e adaptado para o [RoyaleTab](https://royaletab.com.br).

## Stack

- Next.js com App Router (pasta `app/`)
- Versões em `package.json`; versão do Node em `.nvmrc`

## Comandos

```bash
npm install
npm run dev
npm run build
npm run start
npm run lint          # ESLint (eslint-config-next + eslint-config-prettier)
npm run format        # formata os arquivos com o Prettier
npm run format:check  # só verifica a formatação, sem alterar arquivos
npm test              # sobe o Postgres, faz o build, liga o servidor, roda o Vitest e desliga o servidor
npm run services:up   # sobe o Postgres local no Docker (credenciais em .env.development)
npm run services:stop # para o container do Postgres
npm run services:down # remove o container do Postgres
```

## Convenções

- Mantenha o código mínimo e siga as convenções atuais do Next.js: Server Components por padrão, `"use client"` só onde há interatividade, `next/font` para fontes e `metadata` exportado para o `<head>`.
- Sempre responda em português.
- Textos, commits e interface ficam em português.
- Antes de commitar, rode `npm run format` e `npm run lint`; o código deve passar sem erros.
- Toda rota precisa de um teste E2E em `tests/` que acessa o servidor e o banco de dados de verdade, sem mocks. O `npm test` sobe o Postgres, faz o build, liga o servidor e roda os testes.

## Fluxo de trabalho (GitHub Flow)

- Nunca commite direto na `main`.
- Sempre crie a branch a partir da `main` atualizada: `git switch main && git pull --ff-only && git switch -c <nome-da-branch>`.
- Faça commits na branch, dê push e abra um pull request para a `main`.
- Depois do merge, apague a branch remota e a local: `git switch main && git pull --ff-only && git push origin --delete <nome-da-branch> && git branch -d <nome-da-branch>`.
