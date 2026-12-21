# 💰 Mini Fintech — App de Controle de Gastos com IA

Um aplicativo web full-stack para gerenciar despesas pessoais com categorização automática via IA, insights de gastos e visualizações em tempo real.

## 🎯 Objetivo do Projeto

Demonstrar competências em:
- **Frontend moderno**: React com state management e componentes reutilizáveis
- **Backend robusto**: Node.js/Express com autenticação segura
- **Integração com IA**: Categorização inteligente de transações
- **Full-stack**: Deploy completo e documentação profissional

## ✨ Features Principais

### MVP (Fase 1)
- ✅ Autenticação de usuário (JWT)
- ✅ CRUD de transações (despesas/receitas)
- ✅ Categorização automática com IA
- ✅ Dashboard com gráficos (despesas por categoria)
- ✅ Filtros por período e categoria
- ✅ Relatório mensal

### Futuro (Fase 2)
- 🚀 Orçamentos e alertas
- 🚀 Exportação para PDF/CSV
- 🚀 Integração com Open Banking
- 🚀 App mobile (React Native)

## 🛠️ Tech Stack

| Camada | Tecnologia | Razão |
|--------|-----------|-------|
| **Linguagem** | TypeScript | Tipagem estática end-to-end (frontend e backend) |
| **Frontend** | React 18 + Vite | Build rápido, HMR, bundle otimizado |
| **Styling** | Tailwind CSS | Utilitários, design responsivo |
| **Gráficos** | Recharts | Simples, React-friendly |
| **Backend** | Node.js + Express | Runtime rápido, ecosystem rico |
| **Banco de Dados** | PostgreSQL | Relacional, confiável, ACID |
| **ORM** | Prisma | Type-safe, migrações automáticas |
| **Autenticação** | JWT + bcrypt | Stateless, escalável |
| **IA** | OpenAI API | Categorização de texto, insights |
| **Validação** | Zod | Type-safe, mensagens customizáveis |
| **Testes** | Vitest + Jest | Rápido, pytest-like |

## 📁 Estrutura do Projeto

```
mini-fintech/
├── frontend/                 # React app
│   ├── src/
│   │   ├── components/      # Componentes reutilizáveis
│   │   ├── pages/           # Páginas (Login, Dashboard, etc)
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # Chamadas à API
│   │   ├── store/           # Zustand state
│   │   ├── types/           # TypeScript types
│   │   └── App.tsx
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── backend/                  # Node.js/Express
│   ├── src/
│   │   ├── routes/          # Rotas (auth, transactions, etc)
│   │   ├── controllers/      # Lógica das rotas
│   │   ├── services/        # Serviços (IA, cálculos, etc)
│   │   ├── middleware/      # Autenticação, validação
│   │   ├── utils/           # Helpers
│   │   ├── prisma/          # Schema do banco
│   │   └── app.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── ARCHITECTURE.md          # Decisões técnicas
├── SETUP.md                 # Instalação passo-a-passo
├── API.md                   # Documentação de endpoints
├── PROJECT_STRUCTURE.md     # Organização de pastas
├── CONTRIBUTING.md          # Padrões e workflow de Git
├── ROADMAP.md               # Features futuras
└── README.md               # Este arquivo

```

## 🚀 Quick Start

### Pré-requisitos
- Node.js 18+
- PostgreSQL 14+
- OpenAI API key

### 1️⃣ Clone e instale
```bash
git clone https://github.com/seu-usuario/mini-fintech.git
cd mini-fintech

# Backend
cd backend
npm install
cp .env.example .env
# Configure as variáveis em .env

# Frontend
cd ../frontend
npm install
```

### 2️⃣ Setup do banco
```bash
cd backend
npx prisma migrate dev --name init
```

### 3️⃣ Inicie os servidores
```bash
# Terminal 1 — Backend
cd backend
npm run dev  # Roda em http://localhost:5000

# Terminal 2 — Frontend
cd frontend
npm run dev  # Roda em http://localhost:5173
```

Acesse **http://localhost:5173** e crie uma conta.

## 📚 Documentação

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** — Decisões de design, fluxo de dados, padrões
- **[SETUP.md](./SETUP.md)** — Instalação detalhada, troubleshooting
- **[API.md](./API.md)** — Todos os endpoints com exemplos de request/response
- **[ROADMAP.md](./ROADMAP.md)** — Próximas features e melhorias planejadas

## 🔐 Segurança

- Senhas com bcrypt (10 rounds)
- JWT com expiração (7 dias)
- CORS configurado para produção
- Variáveis sensíveis em .env
- Validação de input com Zod
- Rate limiting em produção

## 📊 Exemplo de Uso

```typescript
// Frontend — Adicionar transação
const { data } = await api.post<Transaction>('/transactions', {
  description: "Almoço no restaurante",
  amount: 35.50,
  type: "expense",
  date: "2024-01-15"
})
// Backend automaticamente categoriza como "Alimentação"
// e retorna insights: "Você gastou 10% a mais em refeições este mês"
```

## 🧪 Testes

```bash
# Backend
cd backend
npm run test

# Frontend
cd frontend
npm run test
```

## 📦 Deploy

### Backend (Render/Heroku)
```bash
git push heroku main
```

### Frontend (Vercel)
```bash
vercel --prod
```

Ver [SETUP.md](./SETUP.md) para instruções detalhadas.

## 📈 Métricas de Qualidade

- ✅ **Coverage**: 80%+ de cobertura de testes
- ✅ **TypeScript**: 100% tipado
- ✅ **Lighthouse**: Score 90+
- ✅ **Performance**: API <100ms em média

## 🤝 Contribuindo

Este é um projeto pessoal de portfolio. PRs não são aceitas, mas feedback é bem-vindo!

## 📝 Licença

MIT — Use livremente para aprendizado pessoal.

## 👤 Autor

Seu Nome — [GitHub](https://github.com/seu-usuario) | [LinkedIn](https://linkedin.com/in/seu-perfil)

---

**Quer começar?** Leia [SETUP.md](./SETUP.md) para instruções passo-a-passo.
