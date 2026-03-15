# Especificação Técnica: Code Editor com Syntax Highlighting

## 1. Conclusão dos Estudos

### Referência: Ray.so
Identificamos que a excelência visual se deve ao uso do **Shiki** (motor TextMate do VS Code). Para permitir edição "ao vivo" com alta performance, utilizaremos a técnica de sobreposição: um `<textarea>` transparente sobre uma camada de visualização renderizada pelo Shiki.

---

## 2. Proposta de Implementação (Premium)

### Arquitetura Sugerida
- **Camada de Interação (Client):** `<textarea>` com texto transparente, preservando o cursor (`caret-color: accent-green`).
- **Camada de Visualização (Hybrid):** Componente `CodeBlock` alimentado em tempo real.
- **Detecção Automática:** `highlight.js` rodando em um `useEffect` com debounce para identificar a linguagem e atualizar o estado do Shiki.

### Stack Definida
- **Frontend:** Next.js 16 (App Router), Tailwind v4, Shiki, Highlight.js.
- **Backend (Popular/Escalável):** Next.js API Routes (Serverless) + Prisma ORM + PostgreSQL (via Supabase ou Docker local).
- **Persistência Local:** Sincronização do estado do editor com `localStorage` para evitar perda de dados (Draft Mode).

---

## 3. Especificação da Feature

### Requisitos Funcionais
- **Limite de Performance:** O editor aceitará até **5.000 caracteres** (~500 linhas). Esse limite oferece flexibilidade total para snippets reais enquanto mantém a renderização do Shiki instantânea.
- **Auto-detect:** Detecção automática via `hljs` no `onPaste`.
- **Manual Override:** Dropdown para seleção manual de linguagem no header.
- **Draft System:** O código digitado será salvo no `localStorage` e restaurado ao recarregar a página.

### Requisitos Visuais
- Cursor personalizado em `accent-green`.
- Preservação de indentação e suporte a `Tab`.
- Estilo Tech-Brutalist (bordas quadradas, Dark Mode absoluto).

---

## 4. TO-DO List (Roteiro de Implementação)

### [ ] Sprint 1: Infraestrutura & Detecção
- Instalar `highlight.js`.
- Criar hook `useLanguageDetection` para automatizar a troca de linguagem.
- Implementar utilitário de persistência (`useLocalStorage`).

### [ ] Sprint 2: Core Editor (The "Magic" Layer)
- Criar componente `CodeEditor` que sincroniza o `<textarea>` com o `CodeBlock`.
- Garantir que o scroll das duas camadas esteja 100% sincronizado.
- Aplicar o limite de 5.000 caracteres com feedback visual (contador opcional).

### [ ] Sprint 3: Integração Backend (Preview)
- Configurar Prisma e esquema inicial de `Snippet`.
- Criar API Route `POST /api/roast` para receber o código e preparar a futura análise.

---

## 5. Definições Finais (Validadas)
1. **Linguagens:** Focaremos no subset popular (JS, TS, Python, Go, Rust, Java, HTML, CSS, PHP).
2. **Backend:** Next.js API Routes será o cérebro da operação.
3. **Drafts:** Implementado via LocalStorage.
