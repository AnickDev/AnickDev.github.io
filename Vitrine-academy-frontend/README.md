# Vitrine Academy — Frontend (React + JavaScript + CSS)

## Executar
1. **Banco**: crie apenas o schema `portfolioSenai` no MySQL (credenciais em `backend/src/config/conn.js`). Tabelas e colunas são criadas/atualizadas automaticamente quando o backend inicia.
2. **Backend**: `cd backend && npm install && npm run dev` (porta 3333; `.env` com `JWT_SECRET`).
3. **Frontend**: `cd Vitrine-academy-frontend && npm install && npm run dev` → http://localhost:5173

## Variável de ambiente
`VITE_API_URL=http://localhost:3333` (veja `.env.example`; copie para `.env`).

## Estrutura
- `src/services/api.js` — único ponto de requisições HTTP (JWT, FormData, erros, URL de arquivos)
- `src/context/AuthContext.jsx` — sessão (localStorage), login, logout, tratamento de 401
- `src/pages/` — Entrada, Inicio, Login, Cadastro, Perfil, Painel, Portfolio, NaoEncontrada
- `src/components/` — Modal, Formularios, ItemProjeto, Campo, Avisos, RotaPrivada, SecaoSobre, EfeitoBlur
- `src/style.css` — todo o CSS tradicional (tokens do Lovable preservados)

## Meus registros (`/painel`)
CRUD completo, pela interface, de áreas, diários bimestrais, projetos, mídias dos projetos (envio, troca e exclusão de arquivos) e reflexões anuais, com filtro por escola. As áreas são do próprio aluno em cada escola, e os formulários só oferecem áreas da escola escolhida. Nenhuma área é criada automaticamente: o aluno cadastra as suas na aba Áreas.
