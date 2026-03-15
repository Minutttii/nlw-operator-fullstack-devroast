# Especificação Técnica: Integração tRPC + SSR + TanStack Query

## 1. Conclusão dos Estudos / Referências
Com base nas documentações oficiais do tRPC e TanStack Query v5, identificamos que a melhor forma de integrar tRPC com Next.js 16 (App Router) é através do padrão **Proxy de Deidratação**. 

Diferente do tRPC clássico, no App Router não utilizamos o `withTRPC`. Em vez disso, pré-buscamos (prefetch) os dados em **Server Components** e injetamos o cache no cliente. O cliente, por sua vez, consome esses dados via hooks do TanStack Query, garantindo 0 de latência percebida pelo usuário (SSR perfeito) e tipagem total.

---

## 2. Proposta de Implementação (Modern Stack)

### Arquitetura tRPC v11
Utilizaremos a estrutura de **Bridge**:
- **`src/trpc/init.ts`**: Inicialização do tRPC no servidor.
- **`src/trpc/query-client.ts`**: Fábrica do QueryClient para garantir isolamento entre requests.
- **`src/trpc/server.ts`**: Entry point para Server Components (RSC).
- **`src/trpc/client.tsx`**: Entry point para Client Components (Hooks).
- **`src/app/api/trpc/[trpc]/route.ts`**: O HTTP Handler oficial do Next.js.

### Camadas
- **Camada de Transporte:** HTTP Batching (múltiplas queries em um único request).
- **Camada de Estado:** TanStack Query v5 gerenciando cache e revalidação.
- **Camada de Tipagem:** TypeScript inferindo tipos do Router para os Hooks.

---

## 3. Especificação da Feature

### Requisitos Funcionais
- [ ] Todas as chamadas de API devem ser tipadas automaticamente (sem necessidade de interfaces manuais no front).
- [ ] A página de Leaderboard deve carregar os dados via prefetch no servidor (SSR).
- [ ] O envio de Roasts deve ser uma `mutation` tRPC com validação via Zod.
- [ ] Suporte a erro customizado (ex: erros de limite de IA) retornados via tRPC Error.

### Padrão de Diretórios
```text
src/
  app/api/trpc/[trpc]/route.ts
  trpc/
    routers/ (onde ficam as pastas de rotas)
    _app.ts (root router)
    client.tsx (provider)
    server.ts (rsc caller)
    init.ts (trpc core)
```

---

## 4. TO-DO List (Roteiro)

### [ ] Sprint 1: Setup Core
- Instalar dependências: `@trpc/server`, `@trpc/client`, `@trpc/tanstack-react-query`, `@tanstack/react-query`, `zod`, `server-only`, `client-only`.
- Criar `trpc/init.ts` e configurar o contexto.
- Criar `trpc/query-client.ts` com suporte a deidratação.

### [ ] Sprint 2: Ponte Client/Server
- Implementar `trpc/client.tsx` (TRPCProvider).
- Implementar `trpc/server.ts` (Proxy para RSC).
- Registrar o handler em `app/api/trpc/[trpc]/route.ts`.
- Envolver o `RootLayout` no `TRPCProvider`.

### [ ] Sprint 3: Primeiro Router (Roast Router)
- Criar `roasts` router em `trpc/routers/roasts.ts`.
- Implementar a primeira procedure de teste `hello`.
- Migrar o prefetch da página de Leaderboard para tRPC (mesmo que ainda com mock).

---

## 5. Definições Finais / Perguntas

1. **Contexto de Request:** Como o app é anônimo, o nosso contexto de tRPC por enquanto só precisará de acesso aos headers ou banco de dados. Faz sentido adicionar algum ID de sessão anônima no contexto para rate-limiting?
2. **Streaming:** Deseja habilitar o streaming de dados (onde partes da página carregam enquanto a query tRPC resolve)? Isso exige uma configuração extra no `makeQueryClient`.
3. **Zod Shorthand:** Utilizaremos o Zod para validar todos os inputs do tRPC para garantir segurança no banco.
