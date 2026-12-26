# AGENTS.md

## Sobre o projeto

**tabnews-ia** — implementação de um novo TabNews (comunidade brasileira de conteúdo sobre tecnologia) construído com agentes de IA.

## Stack

- **Next.js** com App Router (pasta `app/`)
- **React**
- JavaScript puro (sem TypeScript)

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — sobe o build de produção
- `npm run services:up` / `services:stop` / `services:down` — sobe, para ou remove o Postgres local (Docker, `infra/compose.yaml`)
- `npm test` — faz o build e roda os testes (precisa do banco rodando: `npm run services:up`)

## Testes

- **Toda rota precisa de um teste E2E.** O teste faz requisições HTTP de verdade para o servidor (o `next start` que o `tests/global-setup.js` sobe) e usa o banco Postgres de verdade, sem mocks. Quando a rota lê ou escreve no banco, o teste confere o resultado consultando o banco diretamente (`infra/database.js`).
- O ESLint bloqueia mocks nos testes (`vi.mock`, `vi.fn`, `vi.spyOn` etc.) e o Vitest falha todo teste que termina sem executar nenhum `expect` (`expect.requireAssertions`).
- Os testes de API ficam em `tests/` espelhando o caminho da rota, um arquivo por método: por exemplo, `GET /api/v1/status` → `tests/api/v1/status/get.test.js`.

## Fluxo de trabalho (GitHub Flow)

- Nunca commite direto na `main`. Toda mudança passa por uma branch e um pull request.
- Antes de criar a branch, atualize a `main`: `git checkout main && git pull`. A branch sempre parte da `main` atualizada.
- Use nomes de branch curtos e descritivos (ex.: `rota-status`).
- Faça commits, suba a branch (`git push -u origin <branch>`) e abra o pull request para a `main`.
- Depois do merge, apague a branch remota (`git push origin --delete <branch>`) e a local (`git checkout main && git pull && git branch -d <branch>`).

## Notas

- A documentação do Next.js compatível com a versão instalada está em `node_modules/next/dist/docs/`. Consulte-a antes de escrever código Next.js.
- Idioma do projeto e da interface: português (pt-BR).
