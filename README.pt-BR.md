# Starter Next.js do Astro Engine

Demo responsiva de um SaaS em Next.js com criação real de checkout hospedado no servidor e validação HMAC de webhooks.

Copie `.env.example` para `.env.local`, preencha uma chave com `checkout_sessions.write`, o slug do checkout, o `priceId` e o segredo do webhook, e execute `npm install && npm run dev`.

Antes de produção, substitua a identidade fixa pelo usuário autenticado e o armazenamento em memória por uma transação persistente com índice único em `Astro-Event-Id`. O acesso deve ser alterado apenas por webhooks válidos com `livemode: true`, nunca pelo redirecionamento do navegador.

Consulte a [documentação](https://astroengine.com.br/docs/) e o [OpenAPI](https://astroengine.com.br/docs/openapi.json).

