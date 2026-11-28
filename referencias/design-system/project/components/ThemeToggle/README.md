# ThemeToggle

Seletor de tema em três posições, Sistema, Claro e Escuro, com Sistema como valor inicial.

- No menu, use `compact` (só ícones, com `aria-label` e `title`). Na página Sobre ou no rodapé, a versão com rótulos.
- O componente só informa a escolha por `onChange`. A página aplica: grava a escolha no `localStorage` e põe `data-theme="light"` ou `"dark"` no `<html>`; com `system`, usa `matchMedia('(prefers-color-scheme: dark)')` e acompanha a mudança do sistema.
- Leia a escolha salva num script inline no `<head>` para aplicar o tema antes da primeira pintura, e passe-a como `value`.
- É um `radiogroup`: Tab entra na opção ativa, as setas trocam de opção.
- O consumidor fornece: `value` ou `defaultValue`, `onChange`.
