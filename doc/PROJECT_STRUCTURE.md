# 📁 Estrutura do Projeto — Mini Fintech

Guia detalhado de organização de pastas e responsabilidades de cada arquivo.

---

## 🏗️ Estrutura Geral

```
mini-fintech/
├── backend/                       # Node.js + Express + TypeScript
├── frontend/                      # React + Vite + TypeScript
├── docs/                          # Documentação adicional
├── .gitignore                     # Git ignore patterns
├── .github/
│   └── workflows/                 # CI/CD (GitHub Actions)
├── docker-compose.yml             # Orquestração de containers
├── README.md                      # Este arquivo
├── ARCHITECTURE.md                # Decisões arquiteturais
├── SETUP.md                       # Guia de instalação
├── API.md                         # Documentação de endpoints
├── ROADMAP.md                     # Features futuras
└── LICENSE                        # MIT License
```

---

## 🔙 Backend — Node.js/Express + TypeScript

```
backend/
│
├── src/
│   ├── app.ts                      # Criação da app Express
│   ├── server.ts                   # Entrada principal
│   │
│   ├── routes/                     # Rotas da API
│   │   ├── auth.routes.ts          # POST /auth/register, /login
│   │   ├── transactions.routes.ts  # CRUD de transações
│   │   └── dashboard.routes.ts     # GET /dashboard/summary
│   │
│   ├── controllers/                # Lógica das rotas
│   │   ├── authController.ts       # Login/register logic
│   │   ├── transactionController.ts # Transação CRUD
│   │   └── dashboardController.ts  # Agregações e insights
│   │
│   ├── services/                   # Serviços (lógica de negócio)
│   │   ├── aiService.ts            # Integração OpenAI
│   │   ├── authService.ts          # JWT, bcrypt
│   │   ├── transactionService.ts   # Cálculos, filtros
│   │   └── insightService.ts       # Geração de insights
│   │
│   ├── middleware/                 # Express middleware
│   │   ├── authMiddleware.ts       # Validação JWT
│   │   ├── validationMiddleware.ts # Zod validation
│   │   ├── errorHandler.ts         # Error handling
│   │   └── cors.ts                 # CORS config
│   │
│   ├── prisma/                     # Database ORM
│   │   ├── schema.prisma           # Modelo de dados
│   │   ├── migrations/             # Histórico de migrações
│   │   └── seed.ts                 # Dados de teste
│   │
│   ├── types/                      # TypeScript types
│   │   ├── index.ts                # Tipos compartilhados
│   │   ├── transaction.ts          # Types de transação
│   │   └── user.ts                 # Types de usuário
│   │
│   ├── utils/                      # Funções auxiliares
│   │   ├── logger.ts               # Winston logger
│   │   ├── validators.ts           # Schemas Zod
│   │   ├── constants.ts            # Constantes (categorias, etc)
│   │   └── helpers.ts              # Funções utilitárias
│   │
│   └── config/                     # Configurações
│       ├── database.ts             # Conexão Prisma
│       ├── env.ts                  # Validação de .env
│       └── openai.ts               # Client OpenAI
│
├── tests/                          # Testes
│   ├── unit/                       # Testes unitários
│   │   ├── services/
│   │   └── utils/
│   ├── integration/                # Testes de integração
│   │   ├── auth.test.ts
│   │   └── transactions.test.ts
│   └── setup.ts                    # Setup de testes
│
├── scripts/                        # Scripts auxiliares
│   ├── migrate.ts                  # Migrações
│   └── cleanup.ts                  # Limpeza de dados antigos
│
├── logs/                           # Logs de aplicação
│   ├── app.log
│   └── error.log
│
├── .env.example                    # Template de variáveis
├── .eslintrc.json                  # Linter config
├── .prettierrc                     # Formatter config
├── jest.config.js                  # Jest config (ts-jest)
├── tsconfig.json                   # TypeScript config
├── package.json                    # Dependências
├── package-lock.json               # Lock file
└── Dockerfile                      # Docker config
```

---

## 🎨 Frontend — React/Vite + TypeScript

```
frontend/
│
├── src/
│   ├── main.tsx                    # Entrada da app
│   ├── App.tsx                     # Componente raiz
│   ├── App.css                     # Estilos globais
│   │
│   ├── components/                 # Componentes reutilizáveis
│   │   ├── Auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   └── LoginForm.module.css
│   │   │
│   │   ├── Dashboard/
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── SummaryCard.tsx
│   │   │   └── DashboardLayout.module.css
│   │   │
│   │   ├── Transactions/
│   │   │   ├── TransactionForm.tsx
│   │   │   ├── TransactionList.tsx
│   │   │   ├── TransactionItem.tsx
│   │   │   ├── TransactionFilters.tsx
│   │   │   └── Transactions.module.css
│   │   │
│   │   ├── Charts/
│   │   │   ├── CategoryChart.tsx        # Gráfico de categorias
│   │   │   ├── TrendChart.tsx           # Gráfico de tendências
│   │   │   └── Charts.module.css
│   │   │
│   │   ├── Common/
│   │   │   ├── Header.tsx
│   │   │   ├── Navigation.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   ├── ErrorBoundary.tsx
│   │   │   └── Common.module.css
│   │   │
│   │   └── UI/                     # Componentes base
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       ├── Modal.tsx
│   │       ├── Toast.tsx
│   │       └── UI.module.css
│   │
│   ├── pages/                      # Páginas (rotas)
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── TransactionsPage.tsx
│   │   ├── NotFoundPage.tsx
│   │   └── pages.module.css
│   │
│   ├── hooks/                      # Custom React hooks
│   │   ├── useAuth.ts              # Contexto de autenticação
│   │   ├── useTransactions.ts      # Fetch/cache de transações
│   │   ├── useDashboard.ts         # Dados do dashboard
│   │   ├── useForm.ts              # Form state management
│   │   ├── useLocalStorage.ts      # Persistência local
│   │   └── useFetch.ts             # Data fetching genérico
│   │
│   ├── services/                   # Chamadas à API
│   │   ├── api.ts                  # Cliente HTTP
│   │   ├── authService.ts          # Login, register
│   │   ├── transactionService.ts   # Transações CRUD
│   │   └── dashboardService.ts     # Dashboard data
│   │
│   ├── store/                      # State management (Zustand)
│   │   ├── authStore.ts            # Estado de autenticação
│   │   ├── transactionStore.ts     # Estado de transações
│   │   └── uiStore.ts              # Estado de UI (modals, etc)
│   │
│   ├── types/                      # TypeScript types
│   │   ├── index.ts                # Tipos principais
│   │   ├── api.ts                  # Tipos de resposta API
│   │   └── domain.ts               # Tipos de negócio
│   │
│   ├── utils/                      # Funções auxiliares
│   │   ├── formatters.ts           # Formatação (data, currency)
│   │   ├── validators.ts           # Validação de inputs
│   │   ├── constants.ts            # Constantes (cores, etc)
│   │   └── helpers.ts              # Funções úteis
│   │
│   ├── assets/                     # Imagens, ícones, fontes
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── styles/                     # Estilos globais
│   │   ├── globals.css
│   │   ├── variables.css            # CSS variables (cores, fonts)
│   │   └── tailwind.css            # Tailwind imports (se usar)
│   │
│   ├── config/                     # Configurações
│   │   ├── env.ts
│   │   └── api.ts
│   │
│   └── App.test.tsx                # Teste da app
│
├── tests/                          # Testes
│   ├── unit/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── services/
│   ├── integration/
│   │   ├── LoginFlow.test.tsx
│   │   └── TransactionFlow.test.tsx
│   └── setup.ts
│
├── public/                         # Assets estáticos
│   ├── index.html
│   ├── favicon.ico
│   └── robots.txt
│
├── .env.example                    # Template de variáveis
├── .eslintrc.json                  # Linter config
├── .prettierrc                     # Formatter config
├── vitest.config.ts                # Vitest config
├── tsconfig.json                   # TypeScript config
├── tailwind.config.js              # Tailwind config (se usar)
├── postcss.config.js               # PostCSS config
├── vite.config.ts                  # Vite config
├── package.json                    # Dependências
├── package-lock.json               # Lock file
├── index.html                      # HTML principal
└── Dockerfile                      # Docker config
```

---

## 📋 Convenções de Nomenclatura

### Backend

```
Routes:
POST   /auth/register               # Novo usuário
POST   /auth/login                  # Login
GET    /auth/me                     # Usuário atual
POST   /transactions                # Nova transação
GET    /transactions                # Listar
GET    /transactions/:id            # Detalhe
PUT    /transactions/:id            # Atualizar
DELETE /transactions/:id            # Deletar
GET    /dashboard/summary           # Resumo
GET    /dashboard/chart-data        # Dados gráficos

Controllers:
authController.ts
  - register()
  - login()
  - getMe()

transactionController.ts
  - createTransaction()
  - getTransactions()
  - getTransaction()
  - updateTransaction()
  - deleteTransaction()

Services:
aiService.ts       # Tudo relacionado a IA
authService.ts     # JWT, senha, hash
transactionService.ts # Lógica de negócio
```

### Frontend

```
Components:
<LoginForm />           # Formulário de login
<TransactionList />     # Lista de transações
<CategoryChart />       # Gráfico de categoria

Hooks:
useAuth()               # Autenticação
useTransactions()       # Transações
useFetch()              # Fetch genérico

Utils:
formatCurrency()        # Formata R$ 1.234,56
formatDate()            # Formata data
calculateTotal()        # Cálculos

Services:
authService.login()     # API de login
transactionService.get() # API de transações
```

---

## 📊 Padrão de Arquivo

### Backend Route
```typescript
// src/routes/example.routes.ts
import express from 'express';
import { exampleController } from '../controllers';
import { authMiddleware } from '../middleware';

const router = express.Router();

// Rotas públicas
router.post('/public', exampleController.publicAction);

// Rotas protegidas
router.use(authMiddleware); // Aplicar middleware a partir daqui
router.get('/', exampleController.list);
router.post('/', exampleController.create);
router.put('/:id', exampleController.update);
router.delete('/:id', exampleController.delete);

export default router;
```

### Backend Controller
```typescript
// src/controllers/exampleController.ts
import { Request, Response, NextFunction } from 'express';
import { exampleService } from '../services/exampleService';

export const exampleController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await exampleService.getAll(req.user.id);
      res.json(data);
    } catch (error) {
      next(error); // Passa para error handler
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      // Validação feita por middleware
      const data = await exampleService.create(req.body);
      res.status(201).json(data);
    } catch (error) {
      next(error);
    }
  },
};
```

### Frontend Component
```tsx
// src/components/Example.tsx
import { useEffect, useState } from 'react';
import styles from './Example.module.css';
import { api } from '../services/api';
import type { ExampleData } from '../types';

export function ExampleComponent() {
  const [data, setData] = useState<ExampleData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const result = await api.get<ExampleData>('/endpoint');
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className={styles.container}>
      {/* Conteúdo */}
    </div>
  );
}
```

---

## 🧪 Estrutura de Testes

```
Backend Tests:
tests/
├── unit/
│   ├── services/
│   │   ├── authService.test.ts
│   │   └── aiService.test.ts
│   └── utils/
│       └── formatters.test.ts
│
└── integration/
    ├── auth.test.ts              # Flow completo login
    └── transactions.test.ts       # CRUD transações

Frontend Tests:
tests/
├── unit/
│   ├── hooks/
│   │   └── useAuth.test.ts
│   ├── utils/
│   │   └── formatters.test.ts
│   └── services/
│       └── api.test.ts
│
└── integration/
    ├── LoginFlow.test.tsx         # Flow de login
    └── TransactionFlow.test.tsx   # Flow de transações
```

---

## 🔄 Dependencies (Principais)

### Backend
```json
{
  "dependencies": {
    "express": "^4.18",
    "prisma": "^5.0",
    "@prisma/client": "^5.0",
    "jsonwebtoken": "^9.0",
    "bcrypt": "^5.1",
    "openai": "^4.0",
    "zod": "^3.22",
    "dotenv": "^16.0",
    "cors": "^2.8",
    "helmet": "^7.0",
    "winston": "^3.10"
  },
  "devDependencies": {
    "typescript": "^5.3",
    "ts-node-dev": "^2.0",
    "jest": "^29.0",
    "ts-jest": "^29.1",
    "supertest": "^6.3",
    "@types/node": "^20.0",
    "@types/express": "^4.17",
    "@types/jsonwebtoken": "^9.0",
    "@types/bcrypt": "^5.0",
    "@types/cors": "^2.8",
    "@types/jest": "^29.5",
    "@types/supertest": "^6.0"
  }
}
```

### Frontend
```json
{
  "dependencies": {
    "react": "^18.2",
    "react-dom": "^18.2",
    "react-router-dom": "^6.0",
    "zustand": "^4.4",
    "recharts": "^2.10",
    "axios": "^1.6",
    "zod": "^3.22"
  },
  "devDependencies": {
    "typescript": "^5.3",
    "vite": "^5.0",
    "@vitejs/plugin-react": "^4.2",
    "vitest": "^1.0",
    "@types/react": "^18.2",
    "@types/react-dom": "^18.2",
    "@testing-library/react": "^14.0",
    "tailwindcss": "^3.3"
  }
}
```

---

## 🎯 Best Practices

### Organização
✅ Agrupar por feature, não por tipo de arquivo
✅ Componentes reutilizáveis em `components/`
✅ Páginas em `pages/`
✅ Lógica em `services/`

❌ Não colocar tudo em uma pasta `utils/`
❌ Não importar com caminhos relativos profundos (`../../../`)

### Tipagem
✅ Usar TypeScript para tipo safety
✅ Exportar tipos reutilizáveis
✅ Validar com Zod em entrada

❌ Deixar `any` no código
❌ Não validar inputs

### Testes
✅ Testar lógica de negócio
✅ Testar casos de erro
✅ 80%+ coverage

❌ Não testar implementação (testes frágeis)

---

**Próximo passo**: Leia [CONTRIBUTING.md](./CONTRIBUTING.md) para o workflow de Git e padrões de código.
