# erp-manager-web

Frontend React (Vite + TypeScript) do ERP Manager. Em desenvolvimento, o Vite envia `/api` para o BFF em `http://localhost:3000`.

## Pré-requisitos

- Node.js LTS (20+)
- BFF em execução (`erp-manager-bff`)

## Configuração

```bash
npm install
```

## Executar

```bash
npm run dev
```

App em `http://localhost:5173`.

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Desenvolvimento |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build |
| `npm run generate:api-types` | Gera tipos do OpenAPI do core (requer compatibilidade TS 5.x no openapi-typescript) |

Tipos da API estão em [`src/api/types.ts`](src/api/types.ts) (manutenção manual enquanto o gerador não suporta TypeScript 7).