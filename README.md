# PVBR - Frontend
Website feito para a empresa PV Brasil, criado em React, Tailwind CSS e Vite.

## Comandos
- `npm install` — instala as dependências
- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção (`dist/`)
- `npm run lint` — ESLint

## Páginas
| Rota | Página |
| --- | --- |
| `/` | Início (hero, vídeo da loja, parceiros, avaliações, CTA atacado) |
| `/quem-somos` | Quem Somos (missão, pilares, trajetória) |
| `/localizacao` | Localização (mapa e horários) |
| `/parceiros` | Parceiros |
| `/atacado` | Atacado (canal B2B, passo a passo, FAQ) |
| `/contato` | Contato (formulário que abre o WhatsApp do setor certo) |

Telefones, e-mail, endereço, horários e redes sociais ficam em `src/data/contact.js`; os links do menu e do rodapé, em `src/components/navLinks.js`.

## Deploy
Hospedado no Cloudflare Pages (build: `npm run build`, saída: `dist`). Como o projeto não tem um `404.html`, o Pages já serve o `index.html` para qualquer rota, então as rotas do React Router funcionam sem configuração extra. Não adicione um `404.html` em `public/`, senão esse comportamento para.

## O que ainda falta
- Página de Serviços / Projetos, se ainda fizer sentido
