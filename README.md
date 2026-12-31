# Site da SoluctionTree

Next.js com TypeScript. A página e o envio de pedidos (`POST /api/pedido`) ficam no mesmo projeto, sem banco de dados. Use sempre yarn.

```sh
yarn
yarn dev         # http://localhost:3000
yarn test
yarn typecheck
yarn build
```

Sem `SMTP_URL`, em desenvolvimento o pedido é validado e só aparece no log. Em produção o envio exige `SMTP_URL` e as chaves do Turnstile (veja `.env.example`).

Textos, projetos e equipe ficam em `lib/content.ts`.

A publicação usa um projeto de deployment separado.


