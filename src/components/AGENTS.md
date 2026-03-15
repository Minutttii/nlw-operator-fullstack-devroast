# DevRoast Development Guidelines: UI Components

Este documento define os padrões técnicos e arquiteturais para a criação de componentes de UI no projeto DevRoast. Todos os agentes e desenvolvedores devem seguir estas diretrizes para garantir consistência, performance e manutenibilidade.

## 🏗️ Estrutura de Arquivos
- **Localização**: Todos os componentes genéricos devem residir em `src/components/ui/`.
- **Nomenclatura**: Arquivos em kebab-case (ex: `text-input.tsx`).
- **Exportação**: Use **Named Exports** exclusivamente. Nunca use `default export`.
  ```tsx
  export function MyComponent() { ... }
  ```

## 🎨 Estilização e Variantes
- **Motor de Estilos**: Tailwind CSS + `tailwind-variants` (TV).
- **Fusão de Classes**: Utilize o helper `cn()` de `@/lib/utils` para combinar classes e resolver conflitos do Tailwind.
- **Componentes Base**: Use a biblioteca `tv` para definir a estrutura de variantes (base, variants, compoundVariants, defaultVariants).

Exemplo de estrutura:
```tsx
const myComponent = tv({
  base: "...",
  variants: {
    variant: {
      primary: "bg-accent-green",
      outline: "border border-input",
    },
    size: {
      sm: "px-2",
      md: "px-4",
    }
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  }
});
```

## ⌨️ TypeScript e Propriedades
- **Extensibilidade**: Sempre estenda as propriedades nativas do elemento HTML correspondente.
- **Tipagem de Variantes**: Use `VariantProps<typeof ...>` para extrair os tipos das variantes.
- **Interface**: Nomeie a interface como `[ComponentName]Props`.

```tsx
export interface MyComponentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof myComponent> {}

export function MyComponent({ className, variant, size, ...props }: MyComponentProps) {
  return (
    <div className={cn(myComponent({ variant, size, className }))} {...props} />
  );
}
```

## 🛠️ Ferramentas e Qualidade
- **Linting/Formatting**: O **Biome** é a ferramenta oficial. Rode `npm run check` antes de qualquer commit.
- **Cores**: Use as cores semânticas definidas em `tailwind.config.ts` (ex: `accent-green`). Evite hexadecimais hardcoded nos componentes.
- **Acessibilidade (A11y)**: Siga as diretrizes WCAG 2.1 AA. Use atributos ARIA adequados e garanta navegabilidade via teclado.

## 📐 Integração com Design (Pencil)
- Sempre consulte o arquivo `.pen` via MCP antes de implementar.
- Mapeie propriedades de `frame` para classes Tailwind (padding, gap, cornerRadius).
- Mapeie propriedades de `text` para tipografia (fontSize, fontWeight, fontFamily).

---
*Documento gerado e validado pelo SeniorProjectManager em 13/03/2026.*
