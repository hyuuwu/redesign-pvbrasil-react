# GEMINI.md - Rules and Context for Google Antigravity / Gemini

## 📋 Project Context
- **Name**: PV Brasil Importação - Site Institucional e Atacado (B2B)
- **Stack**: React 19 + Vite 8 + React Router 7 + TailwindCSS 3 (Vanilla CSS + custom tokens)

---

## 🎯 Directives & Core Rules

### 1. Escopo
- Site institucional: não há catálogo de produtos nem preços, e não devem ser adicionados.
- Telefones, e-mail, endereço, horários e redes sociais ficam em `src/data/contact.js`.

### 2. Design & Estética
- **Tema Cyber-Industrial Dark**:
  - Fundo principal: `#0A192F` (`deep-navy`)
  - Containers e Cards: `#112240` (`surface-dark`)
  - Destaques e Accents: `#00D8FF` (`electric-cyan`)
- **Estilo**: Usar glassmorphism, micro-animações, hover effects e tipografia moderna.

---

## 🛠️ Comandos do Projeto
- `npm run dev`: Inicia o servidor de desenvolvimento Vite
- `npm run build`: Executa o build de produção
- `npm run lint`: Executa a verificação do ESLint
