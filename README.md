# Transactions API & Dashboard Financeiro

API REST em **Node.js + Express + Sequelize + MySQL** integrada a um **dashboard financeiro responsivo** em **React 19 + Vite + SCSS + shadcn/ui** para controle de receitas, despesas e tags de classificação.

> **Demo interativa (GitHub Pages):** [https://reisidalt-sc.github.io/transactions_api/](https://reisidalt-sc.github.io/transactions_api/)  
> *No GitHub Pages o dashboard roda em modo demonstração no navegador (`localStorage`), permitindo testar todas as telas e operações de criar, editar, filtrar e excluir sem precisar de um servidor MySQL local.*

---

## Prévia do Dashboard

### Visão Geral Financeira (Desktop)
![Visão Geral do Dashboard Financeiro](./docs/images/dashboard-overview.png)

### Gestão de Transações
![Tela de Transações](./docs/images/dashboard-transactions.png)

### Gestão de Tags
![Tela de Tags](./docs/images/dashboard-tags.png)

### Versão Mobile Responsiva
<p align="center">
  <img src="./docs/images/dashboard-mobile.png" alt="Versão Mobile do Dashboard Financeiro" width="360" />
</p>

---

## Funcionalidades

### Backend (`transactions_api`)
- **Transações (`/transactions`):** listagem, cadastro, edição e exclusão de receitas (`revenue`) e despesas (`expense`) com valor, data, descrição e tag vinculada.
- **Tags (`/tags`):** listagem, criação de tags personalizadas e exclusão com proteção para tags padrão do sistema (`isDefault: true` retorna HTTP `403`).
- **Carga inicial idempotente:** na inicialização, cria o banco (`CREATE DATABASE IF NOT EXISTS`), sincroniza as tabelas e registra as tags padrão sem duplicá-las.

### Frontend (`frontend/`)
- **Interface com `shadcn/ui` + SCSS:** componentes modernos (`Card`, `Table`, `Dialog`, `Select`, `Tabs`, `Badge`, `Button`, `Input`) e estilização modular em SCSS.
- **Cálculo em tempo real:** saldo atual, total de receitas, total de despesas, últimas movimentações e resumo acumulado por tag.
- **Filtros completos:** busca por texto, abas por tipo (Todas / Receitas / Despesas) e filtro por tag.
- **Proxy Vite integrado:** em desenvolvimento local, o dashboard encaminha `/api/*` para a API sem necessidade de alterar o backend.
- **Responsivo (mobile-first):** menu recolhível no mobile, grids adaptativos e tabelas com rolagem horizontal.

---

## Stack Tecnológica

- **Backend:** Node.js (ESM), Express 5, Sequelize 6, MySQL (`mysql2`), `dotenv`, `nodemon`.
- **Frontend:** React 19 (JSX), Vite 6, React Router 7, Axios, SCSS (`sass`), Tailwind CSS v4 + `shadcn/ui` (Radix UI), Bootstrap Icons e Lucide Icons.

---

## Estrutura do Projeto

```text
transactions_api/
├── .github/workflows/
│   └── deploy-pages.yml    # Deploy automático do dashboard no GitHub Pages
├── docs/images/            # Capturas de tela ilustrativas
├── frontend/               # Dashboard React + Vite + shadcn/ui + SCSS
│   ├── src/
│   │   ├── api/            # Cliente Axios e adaptador de demonstração (Pages)
│   │   ├── components/     # Header, Footer, StatCard, FeedbackBanner e ui/ (shadcn)
│   │   ├── lib/            # Utilitários e formatadores PT-BR
│   │   ├── pages/          # Visão Geral, Transações e Tags
│   │   ├── routes/         # Configuração de rotas (React Router)
│   │   └── styles/         # Configuração de tema Tailwind / shadcn
│   └── package.json
├── src/
│   ├── controllers/        # Controllers de transações e tags
│   ├── database/           # Conexão Sequelize + MySQL
│   ├── models/             # Models Sequelize e relacionamento Tag → Transactions
│   ├── router/             # Rotas Express
│   └── seeds/              # Carga inicial das tags padrão
├── app.js                  # Entry point da API
└── package.json
```

---

## Endpoints da API

| Recurso | Método | Rota | Campos principais |
| :--- | :--- | :--- | :--- |
| **Transações** | `GET`, `POST`, `PUT`, `DELETE` | `/transactions`, `/transactions/:id` | `name`, `type` (`revenue`/`expense`), `value`, `description`, `date` (`YYYY-MM-DD`), `tagId` |
| **Tags** | `GET`, `POST`, `DELETE` | `/tags`, `/tags/:id` | `name` (único), `type` (`revenue`/`expense`) — tags padrão (`isDefault`) são protegidas |

---

## Como Rodar Localmente

### Pré-requisitos
- Node.js 20+
- MySQL rodando localmente

### 1. Configurar e iniciar a API
Crie o arquivo `.env` na raiz do projeto com base no `.env.example`:

```env
HOST=localhost
DB_NAME=transactions_api
DB_USER=root
DB_PASS=sua_senha
PORT=3000
```

Instale as dependências e inicie o servidor:

```bash
npm install
npm run dev
```

### 2. Iniciar o Dashboard (Frontend)
Em outro terminal, confira `frontend/.env` (`VITE_API_URL=/api` e `VITE_PROXY_TARGET=http://localhost:3000`) e execute:

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5174`.
