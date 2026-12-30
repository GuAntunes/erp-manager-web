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

## PWA (instalável no celular)

O app é um **Progressive Web App**: após o build em **HTTPS**, dá para instalar no Android (Chrome) ou adicionar à tela inicial no iPhone (Safari).

| Ambiente | Como testar |
|----------|-------------|
| Dev | Service worker ativo (`devOptions.enabled`). Instalação completa ainda exige HTTPS. |
| Local | `npm run build` e `npm run preview` |
| Produção | Deploy do `dist/` com HTTPS |

**API no celular:** o proxy `/api` do Vite só existe em dev no notebook. Em produção ou no preview sem proxy, defina `VITE_API_BASE_URL` (veja `.env.example`) apontando para o BFF, ou sirva o front atrás de um reverse proxy que encaminhe `/api` ao BFF. Ajuste `CORS_ORIGIN` no BFF para a URL do site.

Ícones: `public/favicon.svg`, `public/pwa-192.png`, `public/pwa-512.png`.

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Desenvolvimento |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build |
| `npm run generate:api-types` | Gera tipos via `npx` (openapi-typescript ainda declara TS 5.x; o script usa `--legacy-peer-deps` só nessa execução) |

Tipos da API estão em [`src/api/types.ts`](src/api/types.ts) (manutenção manual enquanto o gerador não suporta TypeScript 7).