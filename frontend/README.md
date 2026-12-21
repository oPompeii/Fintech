# Mini Fintech — Frontend

Frontend React/Vite/TypeScript para o aplicativo de finanças pessoais Mini Fintech.

## 🚀 Tecnologias

- **React 18** — Biblioteca UI
- **Vite** — Build tool rápido
- **TypeScript** — Tipagem estática
- **Tailwind CSS** — Estilização
- **Zustand** — State management
- **React Router** — Roteamento
- **Axios** — Cliente HTTP
- **Vitest** — Framework de testes

## 📁 Estrutura de Pastas

```
src/
├── components/        # Componentes reutilizáveis
│   ├── Header.tsx
│   └── ProtectedRoute.tsx
├── pages/            # Páginas (rotas)
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── DashboardPage.tsx
│   └── TransactionsPage.tsx
├── hooks/            # Custom hooks
│   └── useAuth.ts
├── services/         # Serviços (API, etc)
│   └── api.ts
├── store/            # Estado com Zustand
│   ├── authStore.ts
│   └── transactionStore.ts
├── types/            # Tipos TypeScript
│   └── index.ts
├── App.tsx           # Componente raiz
├── main.tsx          # Entry point
└── index.css         # Estilos globais
```

## 🛠️ Setup Inicial

### 1. Instalar dependências

```bash
cd frontend
npm install
```

### 2. Configurar variáveis de ambiente

```bash
cp .env.example .env
```

Edite `.env`:

```env
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=Mini Fintech
```

### 3. Iniciar servidor dev

```bash
npm run dev
```

Acesse: **http://localhost:5173**

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Iniciar Vite dev server

# Build
npm run build        # Build para produção (gera dist/)
npm run preview      # Preview do build local

# Testes
npm run test         # Rodar testes com Vitest
npm run test:watch   # Watch mode
npm run test:coverage # Gerar relatório de cobertura

# Linting
npm run lint         # Verificar erros
npm run lint:fix     # Corrigir automaticamente
```

## 🔐 Autenticação

O app usa JWT armazenado no localStorage. Fluxo:

1. **Usuário faz login** → API retorna token + user
2. **Token armazenado** em localStorage
3. **Requisições** incluem header `Authorization: Bearer {token}`
4. **401 Unauthorized** → Redireciona para login
5. **Logout** → Remove token e redireciona para login

Hook para usar:

```typescript
const { user, isAuthenticated, login, register, logout } = useAuth();
```

## 📊 State Management (Zustand)

### Auth Store

```typescript
const { user, token, login, register, logout } = useAuthStore();
```

### Transaction Store

```typescript
const {
  transactions,
  isLoading,
  error,
  fetchTransactions,
  createTransaction,
  deleteTransaction,
} = useTransactionStore();
```

## 🌐 API Client

Uso simplificado com axios:

```typescript
import { api } from './services/api';

// GET
const users = await api.get<User[]>('/users');

// POST
const user = await api.post<User>('/users', { name: 'João' });

// PUT
const updated = await api.put<User>('/users/1', { name: 'Maria' });

// DELETE
await api.delete('/users/1');
```

O cliente automaticamente:
- Adiciona token JWT em todas as requisições
- Redireciona para login se token expirar (401)
- Trata erros e lança exceções

## 🎨 Componentes Comuns

### Botões

```tsx
<button className="btn btn-primary">Primary</button>
<button className="btn btn-secondary">Secondary</button>
<button className="btn btn-danger">Danger</button>
```

### Cards

```tsx
<div className="card p-6">
  Conteúdo do card
</div>
```

### Inputs

```tsx
<input type="text" className="input" placeholder="Digite algo" />
<label className="label">Seu label</label>
```

## 🧪 Testes

Exemplo de teste com Vitest:

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MyComponent from './MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

Rodar:

```bash
npm run test              # Uma vez
npm run test:watch       # Modo watch
npm run test:coverage    # Com cobertura
```

## 📱 Páginas

### Login (`/login`)

Formulário de login. Redireciona para dashboard após autenticação.

### Register (`/register`)

Formulário de registro. Cria novo usuário e faz login.

### Dashboard (`/`)

Visão geral:
- Cards com resumo (saldo, receitas, despesas)
- Insights automáticos
- Despesas por categoria (gráfico)
- Transações recentes

### Transações (`/transactions`)

- **Formulário** para criar nova transação
- **Lista** de todas as transações com filtros
- **Botão deletar** para cada transação

## 🚀 Deploy (Vercel)

1. **Push para GitHub**

```bash
git push origin main
```

2. **Conectar no Vercel**
   - Ir para vercel.com
   - Conectar repositório GitHub
   - Selecionar projeto e pasta `frontend`

3. **Configurar variáveis**
   - Adicionar `VITE_API_URL` com URL do backend

4. **Deploy automático**
   - Vercel faz deploy a cada push em main

## 🐛 Troubleshooting

| Problema | Solução |
|----------|---------|
| `Port 5173 já em uso` | `npm run dev -- --port 5174` |
| `Cannot find module` | `npm install` |
| `Testes falham` | `npm run test -- --clearCache` |
| `CORS error` | Verificar `VITE_API_URL` e `CORS_ORIGIN` no backend |
| `Token inválido` | Fazer login novamente |

## 📚 Documentação Completa

- [SETUP.md](../doc/SETUP.md) — Instruções de setup do projeto inteiro
- [ARCHITECTURE.md](../doc/ARCHITECTURE.md) — Decisões de arquitetura
- [API.md](../doc/API.md) — Documentação dos endpoints
- [CONTRIBUTING.md](../doc/CONTRIBUTING.md) — Guia de contribuição

---

**Pronto para começar?** Execute `npm run dev` e abra http://localhost:5173! 🎉
