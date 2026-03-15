# Especificação Técnica: Backend, IA e Persistência

## 1. Visão Geral
A arquitetura do backend do **DevRoast** será focada em anonimato, performance e flexibilidade. Utilizaremos o **Vercel AI SDK** para abstrair provedores de IA e o **Drizzle ORM** com **PostgreSQL** para persistência robusta e tipada.

---

## 2. Stack de Dados
- **Banco de Dados:** PostgreSQL 16 (Rodando via Docker).
- **ORM:** Drizzle ORM (TypeScript-first).
- **Migrations/Studio:** Drizzle Kit.
- **Driver de Conexão:** `postgres` (postgres.js) para compatibilidade com ambientes serverless e tradicionais.

---

## 3. Schema Detalhado (Drizzle)

### 3.1 Enums
Definições estritas para garantir integridade via banco de dados:
- **`language_enum`**: `typescript`, `javascript`, `python`, `php`, `rust`, `go`, `java`, `cpp`, `csharp`, `html`, `css`.
- **`severity_enum`**: `critical` (red), `warning` (amber), `good` (green).

### 3.2 Tabelas

#### `snippets` (O código colado)
| Coluna | Tipo | Detalhes |
| :--- | :--- | :--- |
| `id` | `uuid` | Primary Key, Default: `gen_random_uuid()` |
| `code` | `text` | Conteúdo bruto do código (limite de 5.000 chars) |
| `language` | `language_enum` | Linguagem detectada ou selecionada |
| `roast_mode` | `boolean` | Flag de sarcasmo ativado |
| `created_at` | `timestamp` | Default: `now()` |

#### `roasts` (O resultado da análise)
| Coluna | Tipo | Detalhes |
| :--- | :--- | :--- |
| `id` | `uuid` | Primary Key, Default: `gen_random_uuid()` |
| `snippet_id` | `uuid` | Foreign Key -> `snippets.id` (Unique) |
| `score` | `decimal(3,1)` | Nota final (0.0 a 10.0) |
| `verdict` | `text` | Resumo curto e irônico da análise |
| `created_at` | `timestamp` | Default: `now()` |

#### `roast_details` (Itens/Cards de análise)
| Coluna | Tipo | Detalhes |
| :--- | :--- | :--- |
| `id` | `uuid` | Primary Key |
| `roast_id` | `uuid` | Foreign Key -> `roasts.id` (ON DELETE CASCADE) |
| `title` | `varchar(255)` | Título do problema/elogio |
| `description` | `text` | Explicação detalhada |
| `severity` | `severity_enum` | Nível técnico do item |
| `line_number` | `integer` | Referência à linha do código (opcional) |

### 3.3 Relações (Drizzle Relations)
- **Snippet ↔ Roast:** Um snippet possui exatamente uma (1:1) roast.
- **Roast ↔ RoastDetails:** Uma roast possui muitos (1:N) detalhes de análise (Analysis Cards).

---

## 4. Infraestrutura e Ferramental

### Docker Compose
```yaml
services:
  db:
    image: postgres:16
    container_name: devroast-db
    environment:
      POSTGRES_USER: devuser
      POSTGRES_PASSWORD: devpassword
      POSTGRES_DB: devroast
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:
```

### Drizzle Kit Workflow
- `pnpm db:generate`: Gera arquivos SQL de migration baseados no `schema.ts`.
- `pnpm db:push`: Sincroniza o schema diretamente com o banco (ideal para dev rápido).
- `pnpm db:studio`: Abre o Drizzle Studio em `localhost:4983`.

---

## 5. TO-DO List (Roteiro de Implementação)

### [ ] Sprint 1: Infraestrutura de Dados
- Criar `docker-compose.yml`.
- Instalar dependências (`drizzle-orm`, `postgres`, `ai`, `zod`).
- Configurar ambiente local.

### [ ] Sprint 2: Schema e Migrations
- Implementar `src/db/schema.ts` com enums e tabelas detalhadas.
- Configurar `drizzle.config.ts`.
- Executar `push` inicial para o Postgres.

### [ ] Sprint 3: IA & Persistência Automática
- Criar Service de IA usando Vercel AI SDK.
- Criar Logic de salvamento: Recebe código -> IA gera JSON -> Salva Snippet, Roast e Details em uma única transação.
