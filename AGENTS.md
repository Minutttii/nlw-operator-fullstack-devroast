# DevRoast - AGENTS.md
> Global patterns and guidelines for AI Agents and Developers.

## 📌 The Project
- **Goal:** "Paste your code. Get roasted." A brutalist UI web app for rating code snippets.
- **Stack:** Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript, pnpm.

## 🧱 UI & Component Architecture
- **Location:** Reusable UI components must reside in `src/components/ui/`.
- **Composition Pattern:** Split complex components into logical sub-components (e.g. `Root`, `Header`, `Body`). Avoid monolithic components with too many props.
- **Rules:**
  - ALWAYS use **Named Exports** (`export function Button`). No `default export` for UI library files.
  - ALWAYS use the `cn()` helper (combines `clsx` and `twMerge`) to handle `className` overrides.
  - ALWAYS extend native HTML props (e.g. `React.HTMLAttributes<HTMLDivElement>`) via interfaces.

## 🎨 Styling (Tailwind v4 Native)
- **Tech-Brutalist Design:** Hard corners (`rounded-none`), monospace fonts (`JetBrains Mono`), deep dark background (`#0A0A0A`).
- **Semantic Variables:** DO NOT use raw hex codes in `.tsx`. Use the variables mapped in `src/app/globals.css` (e.g., `bg-bg-page`, `text-accent-green`, `border-border-primary`).
- **Variants:** Use `tailwind-variants` (`tv`) to manage component states and sizes.

## 🛠️ Toolchain
- **Linter/Formatter:** Biome. ALWAYS run `pnpm check` before finalizing tasks.
- **Package Manager:** `pnpm`. DO NOT use `npm` or `yarn`.
- **Hydration:** Ensure `suppressHydrationWarning` is present in `<html>` and `<body>` tags in `layout.tsx`.