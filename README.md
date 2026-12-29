<div align="center">

# 💰 Mini Fintech

### Controle financeiro pessoal com categorização automática por IA

[![CI/CD](https://github.com/oPompeii/Fintech/actions/workflows/ci.yml/badge.svg)](https://github.com/oPompeii/Fintech/actions/workflows/ci.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)

Aplicação web full-stack para gerenciar receitas e despesas, com **categorização automática de transações via IA (Google Gemini)**, **dashboard interativo** com gráficos e **insights financeiros** gerados dinamicamente.

</div>

---

## 📖 Sobre o projeto

O **Mini Fintech** é um projeto pessoal de portfólio que simula um aplicativo de controle de gastos. O objetivo foi construir, do zero, uma aplicação full-stack completa — com autenticação segura, API REST tipada, banco de dados relacional e uma interface moderna — aplicando boas práticas de arquitetura, tipagem e organização de código.

### ✨ Principais funcionalidades

- 🔐 **Autenticação** com JWT (login/registro com senha criptografada via bcrypt)
- 💸 **CRUD de transações** (receitas e despesas) com validação via Zod
- 🤖 **Categorização automática com IA** — a API sugere a categoria de transações enviadas sem uma, se o usuário permitir o uso da IA
- 📊 **Dashboard interativo** com resumo de saldo, receitas, despesas e um gráfico de pizza (donut) de despesas por categoria
- 💡 **Insights automáticos** gerados por IA com base no histórico de gastos
- 🔒 **Privacidade** — política e termos no app, IA só com permissão, exportação dos dados e exclusão da conta
- 🗂️ **Filtros** de transações por período, tipo e categoria

---

## 🛠️ Tech Stack

| Camada | Tecnologias |
|---|---|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Zustand, React Router, Recharts |
| **Backend** | Node.js, Express, TypeScript, Prisma ORM |
| **Banco de Dados** | PostgreSQL |
| **Autenticação** | JWT + bcrypt |
| **IA** | Google Gemini (via SDK compatível com OpenAI) |
| **Validação** | Zod |
| **Testes** | Jest (backend), Vitest + Testing Library (frontend) |
| **CI/CD** | GitHub Actions |

---

## 📁 Estrutura do projeto

```
mini-fintech/
├── frontend/                 # SPA em React + Vite
│   └── src/
│       ├── components/       # Componentes reutilizáveis
│       ├── pages/             # Login, Registro, Dashboard, Transações
│       ├── hooks/              # Custom hooks
│       ├── services/           # Comunicação com a API
│       ├── store/               # Estado global (Zustand)
│       └── types/                 # Tipos TypeScript compartilhados
│
├── backend/                  # API REST em Express
│   └── src/
│       ├── routes/            # Definição das rotas
│       ├── controllers/        # Handlers das requisições
│       ├── services/            # Regras de negócio + integração com IA
│       ├── middleware/           # Autenticação e tratamento de erros
│       ├── config/                # Configurações e variáveis de ambiente
│       └── prisma/                # Schema e migrações do banco
│
├── doc/                      # Documentação detalhada (arquitetura, API, setup)
├── docker-compose.yml        # PostgreSQL para desenvolvimento local
└── .github/workflows/        # Pipeline de CI
```

---

## 🚀 Como executar localmente

### Pré-requisitos

- [Node.js 18+](https://nodejs.org)
- [Docker](https://www.docker.com/products/docker-desktop) (para o PostgreSQL) ou uma instância PostgreSQL local
- Uma chave de API gratuita do [Google Gemini](https://aistudio.google.com/app/apikey) (opcional, habilita as features de IA)

### 1. Clonar o repositório

```bash
git clone https://github.com/oPompeii/Fintech.git
cd Fintech
```

### 2. Configurar o backend

```bash
cd backend
npm install
cp .env.example .env
# Edite o .env com sua DATABASE_URL, JWT_SECRET e GEMINI_API_KEY
```

### 3. Subir o banco de dados

```bash
# na raiz do projeto
docker-compose up -d

# dentro de backend/
npx prisma migrate dev
```

### 4. Configurar o frontend

```bash
cd ../frontend
npm install
```

### 5. Rodar a aplicação

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd backend
npm run dev

# Terminal 2 — Frontend (http://localhost:5173)
cd frontend
npm run dev
```

Acesse **http://localhost:5173**, crie uma conta e comece a registrar transações.

> Veja o [DEVELOPMENT.md](./DEVELOPMENT.md) para um guia completo de desenvolvimento, scripts disponíveis e troubleshooting.

---

## 🤖 Integração com IA

O backend usa o **Google Gemini** (via endpoint compatível com a API da OpenAI) para duas funcionalidades:

- **Categorização automática**: ao criar uma transação sem categoria definida, a IA analisa a descrição e classifica entre `Alimentação`, `Transporte`, `Habitação`, `Utilidades`, `Lazer`, `Saúde`, `Educação`, `Shopping` ou `Outro`.
- **Insights**: a partir do histórico de transações, a IA gera mensagens curtas com observações sobre os hábitos de consumo do usuário.

As duas só funcionam para quem ligou a IA em **Conta e privacidade**; sem isso, nada é enviado ao Gemini.

Caso a `GEMINI_API_KEY` não esteja configurada, essas features ficam desabilitadas e o restante da aplicação continua funcionando normalmente.

---

## 🧪 Testes

```bash
# Backend
cd backend
npm run test

# Frontend
cd frontend
npm run test
```

---

## 📚 Documentação adicional

| Documento | Conteúdo |
|---|---|
| [DEVELOPMENT.md](./DEVELOPMENT.md) | Guia de desenvolvimento e troubleshooting |
| [doc/ARCHITECTURE.md](./doc/ARCHITECTURE.md) | Decisões de arquitetura e fluxo de dados |
| [doc/API.md](./doc/API.md) | Endpoints da API com exemplos de request/response |
| [doc/SETUP.md](./doc/SETUP.md) | Instalação detalhada |
| [doc/ROADMAP.md](./doc/ROADMAP.md) | Próximas features planejadas |

---

## 🗺️ Roadmap

- [ ] Orçamentos mensais com alertas
- [ ] Exportação de relatórios em PDF/CSV
- [ ] Integração com Open Banking
- [ ] App mobile com React Native

---

## 📝 Licença

Distribuído sob a licença MIT. Veja [LICENSE](./LICENSE) para mais detalhes.

---

<div align="center">

Desenvolvido por **Matheus Pompei** — [GitHub](https://github.com/oPompeii)

</div>
