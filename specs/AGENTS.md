# Specs Guideline - AGENTS.md

Este diretório contém a "Fonte da Verdade" técnica para cada funcionalidade. Siga este padrão para garantir que a implementação seja previsível e de alta qualidade.

## 📝 Formato da Especificação

### 1. Conclusão dos Estudos / Referências
Analise como a funcionalidade funciona em referências (ex: `ray.so`, projetos do curso). Documente o que descobriu sobre a tecnologia ou comportamento.

### 2. Proposta de Implementação
Descreva a arquitetura técnica:
- **Stack:** Bibliotecas necessárias.
- **Camadas:** Onde o código fica (Client vs Server, Hooks, API).
- **Abordagem:** Estratégia principal (ex: Composition Pattern, Overlapping Layers).

### 3. Especificação da Feature
Defina os limites e regras:
- **Requisitos Funcionais:** O que o sistema faz (ex: "limite de 5k chars").
- **Requisitos Visuais:** Estilo e tokens (ex: "cursor em accent-green").

### 4. TO-DO List (Roteiro)
Divida em Sprints acionáveis (Tasks pequenas). Use o formato de checklist `[ ]`.

### 5. Definições Finais / Perguntas
Liste decisões de negócio ou técnicas que precisam de validação do usuário antes de iniciar o código.

---
**Regra de Ouro:** Nenhuma linha de código complexa deve ser escrita sem uma Spec aprovada neste diretório.
