# 🔌 API Reference — Mini Fintech

Documentação completa de todos os endpoints REST do backend.

**Base URL**: `http://localhost:5000` (desenvolvimento) ou `https://api.seu-dominio.com` (produção)

---

## 📌 Convenções

### Headers Obrigatórios
```
Content-Type: application/json
Authorization: Bearer <JWT_TOKEN>  # Em rotas protegidas
```

### Status Codes Padrão
| Code | Significado |
|------|------------|
| `200` | OK — Requisição bem-sucedida |
| `201` | Created — Recurso criado |
| `400` | Bad Request — Dados inválidos |
| `401` | Unauthorized — Token inválido ou ausente |
| `403` | Forbidden — Sem permissão |
| `404` | Not Found — Recurso não encontrado |
| `429` | Too Many Requests — Rate limit excedido |
| `500` | Internal Server Error — Erro no servidor |

### Erros
```json
{
  "error": "Mensagem de erro",
  "code": "ERROR_CODE",
  "details": {}
}
```

---

## 🔐 Autenticação

### POST /auth/register
Criar nova conta de usuário.

**Request:**
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@exemplo.com",
    "password": "Senha123!",
    "acceptedTerms": true
  }'
```

**Body:**
| Campo | Tipo | Validação |
|-------|------|-----------|
| `acceptedTerms` | boolean | Obrigatório, precisa ser `true` |
| `email` | string | Email válido, único |
| `password` | string | Min 8 chars, 1 maiúscula, 1 número |

**Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "usuario@exemplo.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Erro (400):**
```json
{
  "error": "Email já registrado",
  "code": "EMAIL_ALREADY_EXISTS"
}
```

---

### POST /auth/login
Autenticar usuário existente.

**Request:**
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@exemplo.com",
    "password": "Senha123!"
  }'
```

**Body:**
| Campo | Tipo |
|-------|------|
| `email` | string |
| `password` | string |

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "usuario@exemplo.com"
  }
}
```

**Erro (401):**
```json
{
  "error": "Credenciais inválidas",
  "code": "INVALID_CREDENTIALS"
}
```

---

### POST /auth/logout
Logout do usuário (frontend remove token de localStorage).

**Request:**
```bash
curl -X POST http://localhost:5000/auth/logout \
  -H "Authorization: Bearer <token>"
```

**Response (200):**
```json
{
  "message": "Logged out successfully"
}
```

---

### GET /auth/me
Obter dados do usuário autenticado.

**Request:**
```bash
curl -X GET http://localhost:5000/auth/me \
  -H "Authorization: Bearer <token>"
```

**Response (200):**
```json
{
  "id": 1,
  "email": "usuario@exemplo.com",
  "createdAt": "2024-01-15T10:30:00Z",
  "transactionCount": 42,
  "totalSpent": 1250.75
}
```

**Erro (401):**
```json
{
  "error": "Token inválido ou expirado",
  "code": "INVALID_TOKEN"
}
```

---

## 💰 Transações

### POST /transactions
Criar nova transação com categorização automática via IA.

**Request:**
```bash
curl -X POST http://localhost:5000/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "description": "Almoço no restaurante",
    "amount": 35.50,
    "type": "expense",
    "date": "2024-01-15T12:30:00Z"
  }'
```

**Body:**
| Campo | Tipo | Validação |
|-------|------|-----------|
| `description` | string | Min 3, max 255 chars |
| `amount` | number | > 0, max 2 decimais |
| `type` | enum | "expense" ou "income" |
| `date` | ISO string | Data válida |

**Response (201):**
```json
{
  "transaction": {
    "id": 42,
    "userId": 1,
    "description": "Almoço no restaurante",
    "amount": 35.50,
    "type": "expense",
    "category": "Food & Dining",
    "date": "2024-01-15T12:30:00Z",
    "createdAt": "2024-01-15T13:45:00Z",
    "updatedAt": "2024-01-15T13:45:00Z"
  },
  "insight": {
    "message": "Você gastou 15% a mais em alimentação esta semana",
    "category": "Food & Dining",
    "weeklyChange": 15
  }
}
```

**Categorias Suportadas:**
- Food & Dining
- Transportation
- Entertainment
- Healthcare
- Shopping
- Utilities
- Other

**Erro (400):**
```json
{
  "error": "Valor deve ser maior que 0",
  "code": "INVALID_AMOUNT"
}
```

---

### GET /transactions
Listar transações do usuário com filtros opcionais.

**Request:**
```bash
curl -X GET "http://localhost:5000/transactions?month=2024-01&category=Food&limit=20&page=1" \
  -H "Authorization: Bearer <token>"
```

**Query Parameters:**
| Param | Tipo | Padrão | Descrição |
|-------|------|--------|-----------|
| `month` | string | - | Filtrar por mês (YYYY-MM) |
| `category` | string | - | Filtrar por categoria |
| `type` | enum | - | "expense" ou "income" |
| `limit` | number | 50 | Items por página (max 100) |
| `page` | number | 1 | Número da página |
| `startDate` | ISO string | - | Data inicial |
| `endDate` | ISO string | - | Data final |

**Response (200):**
```json
{
  "transactions": [
    {
      "id": 42,
      "description": "Almoço no restaurante",
      "amount": 35.50,
      "type": "expense",
      "category": "Food & Dining",
      "date": "2024-01-15T12:30:00Z"
    },
    {
      "id": 41,
      "description": "Uber para casa",
      "amount": 22.00,
      "type": "expense",
      "category": "Transportation",
      "date": "2024-01-14T18:00:00Z"
    }
  ],
  "pagination": {
    "total": 127,
    "page": 1,
    "limit": 50,
    "pages": 3
  }
}
```

---

### GET /transactions/:id
Obter detalhes de uma transação específica.

**Request:**
```bash
curl -X GET http://localhost:5000/transactions/42 \
  -H "Authorization: Bearer <token>"
```

**Response (200):**
```json
{
  "id": 42,
  "description": "Almoço no restaurante",
  "amount": 35.50,
  "type": "expense",
  "category": "Food & Dining",
  "date": "2024-01-15T12:30:00Z",
  "createdAt": "2024-01-15T13:45:00Z",
  "updatedAt": "2024-01-15T13:45:00Z"
}
```

**Erro (404):**
```json
{
  "error": "Transação não encontrada",
  "code": "TRANSACTION_NOT_FOUND"
}
```

---

### PUT /transactions/:id
Atualizar uma transação existente.

**Request:**
```bash
curl -X PUT http://localhost:5000/transactions/42 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "description": "Almoço no novo restaurante",
    "amount": 40.00,
    "category": "Food & Dining"
  }'
```

**Body:** (Todos os campos opcionais)
```json
{
  "description": "string",
  "amount": "number",
  "type": "expense | income",
  "category": "string",
  "date": "ISO string"
}
```

**Response (200):**
```json
{
  "id": 42,
  "description": "Almoço no novo restaurante",
  "amount": 40.00,
  "type": "expense",
  "category": "Food & Dining",
  "date": "2024-01-15T12:30:00Z",
  "updatedAt": "2024-01-15T14:00:00Z"
}
```

---

### DELETE /transactions/:id
Deletar uma transação.

**Request:**
```bash
curl -X DELETE http://localhost:5000/transactions/42 \
  -H "Authorization: Bearer <token>"
```

**Response (204):**
```
(Sem conteúdo)
```

**Erro (403):**
```json
{
  "error": "Você não tem permissão para deletar esta transação",
  "code": "FORBIDDEN"
}
```

---

## 🔒 Conta e privacidade

Todas as rotas exigem `Authorization: Bearer <JWT_TOKEN>`.

### PUT /account/ai-consent
Liga ou desliga o envio de dados ao Gemini. Body: `{ "enabled": true }`. Retorna o usuário com `aiConsent`.

### GET /account/export
Retorna os dados da conta, os dias do cartão, as compras parceladas e todas as transações. O hash da senha não é incluído.

### DELETE /account
Exclui a conta, o cartão, as parcelas e as transações. Body: `{ "password": "..." }`. Senha errada retorna `400`; depois de 5 tentativas em 15 minutos, `429`.

---

## 💳 Cartão e compras parceladas

Todas as rotas exigem `Authorization: Bearer <JWT_TOKEN>`, e o usuário vem sempre do token. Dados inválidos retornam `400`.

A API guarda só os dois dias da fatura, nunca número, CVV, validade, limite ou banco. As datas são calculadas no fuso de São Paulo, sem IA:
- Dia 29, 30 ou 31 vira o último dia nos meses mais curtos.
- O vencimento é a primeira ocorrência do dia depois do fechamento.
- O melhor dia de compra é o seguinte ao fechamento. Uma compra no próprio dia do fechamento conta na fatura seguinte.

### GET /card
Retorna o cartão, ou `null` se não houver.
```json
{
  "closingDay": 3,
  "dueDay": 10,
  "nextDueDate": "2027-01-10",
  "daysToDue": 12,
  "bestPurchaseDate": "2027-01-04",
  "daysToBestPurchase": 6,
  "bestPurchaseDueDate": "2027-02-10",
  "closesToday": false
}
```

### PUT /card
Cria ou edita. Body: `{ "closingDay": 3, "dueDay": 10 }`, inteiros diferentes de 1 a 31. As parcelas que ainda vão vencer passam a seguir os dias novos.

### DELETE /card
Apaga os dias. As parcelas já registradas mantêm suas datas.

### GET /installments
Lista as compras parceladas, com o que falta vencer e a próxima parcela.

### POST /installments
Exige um cartão cadastrado. Body: `{ "description": "Geladeira", "category": "Habitação", "totalAmount": 2999.90, "count": 10, "purchaseDate": "2026-09-20" }`, de 2 a 48 parcelas.

Cada parcela vira uma despesa na data em que a fatura vence. Até lá, ela não aparece em `/transactions` nem em `/dashboard`.

### DELETE /installments/:id
Exclui a compra e todas as parcelas. Uma parcela não pode ser excluída sozinha por `DELETE /transactions/:id`.

---

## 📊 Dashboard & Relatórios

### GET /dashboard/summary
Obter resumo do mês (total gasto, por categoria, insights).

**Request:**
```bash
curl -X GET "http://localhost:5000/dashboard/summary?month=2024-01" \
  -H "Authorization: Bearer <token>"
```

**Query Parameters:**
| Param | Tipo | Padrão |
|-------|------|--------|
| `month` | string | Mês atual (YYYY-MM) |

**Response (200):**
```json
{
  "summary": {
    "totalExpenses": 1250.75,
    "totalIncome": 5000.00,
    "net": 3749.25,
    "transactionCount": 42,
    "month": "2024-01"
  },
  "byCategory": [
    {
      "category": "Food & Dining",
      "amount": 450.50,
      "percentage": 36,
      "count": 18
    },
    {
      "category": "Transportation",
      "amount": 320.00,
      "percentage": 26,
      "count": 8
    },
    {
      "category": "Entertainment",
      "amount": 200.00,
      "percentage": 16,
      "count": 5
    },
    {
      "category": "Other",
      "amount": 280.25,
      "percentage": 22,
      "count": 11
    }
  ],
  "insights": [
    {
      "type": "high_spending",
      "category": "Food & Dining",
      "message": "Você gastou 36% do total em alimentação",
      "recommendation": "Considere reduzir refeições fora"
    },
    {
      "type": "trend",
      "category": "Transportation",
      "message": "Gastos em transporte aumentaram 20% vs mês passado",
      "recommendation": "Verifique se houve aumento de deslocamentos"
    }
  ]
}
```

---

### GET /dashboard/chart-data
Obter dados formatados para gráficos.

**Request:**
```bash
curl -X GET "http://localhost:5000/dashboard/chart-data?month=2024-01&chartType=categoryPie" \
  -H "Authorization: Bearer <token>"
```

**Query Parameters:**
| Param | Tipo | Opções |
|-------|------|--------|
| `month` | string | YYYY-MM |
| `chartType` | string | categoryPie, dailyLine, typeBar |

**Response (200):**

Para `categoryPie`:
```json
{
  "data": [
    { "name": "Food & Dining", "value": 450.50 },
    { "name": "Transportation", "value": 320.00 },
    { "name": "Entertainment", "value": 200.00 }
  ]
}
```

Para `dailyLine`:
```json
{
  "data": [
    { "date": "2024-01-01", "amount": 25.50 },
    { "date": "2024-01-02", "amount": 0 },
    { "date": "2024-01-03", "amount": 85.25 },
    ...
  ]
}
```

Para `typeBar`:
```json
{
  "data": [
    { "type": "Expense", "amount": 1250.75 },
    { "type": "Income", "amount": 5000.00 }
  ]
}
```

---

## 🏥 Health Check

### GET /health
Status da API.

**Request:**
```bash
curl -X GET http://localhost:5000/health
```

**Response (200):**
```json
{
  "status": "ok",
  "database": "connected",
  "timestamp": "2024-01-15T15:00:00Z"
}
```

---

## 🔄 Exemplos de Uso (Frontend)

### Com Fetch API

```typescript
// Services API wrapper
import type { User, Transaction, CreateTransactionDTO, Insight, DashboardSummary, ChartData } from '../types';

interface RequestOptions extends RequestInit {
  headers?: Record<string, string>;
}

class ApiClient {
  private baseURL: string;
  private token: string | null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.token = localStorage.getItem('token');
  }

  async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw error;
    }

    return response.json();
  }

  // Auth
  register(email: string, password: string) {
    return this.request<{ token: string; user: User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  login(email: string, password: string) {
    return this.request<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  // Transactions
  getTransactions(filters: Record<string, string> = {}) {
    const params = new URLSearchParams(filters);
    return this.request<{ transactions: Transaction[] }>(`/transactions?${params}`);
  }

  createTransaction(data: CreateTransactionDTO) {
    return this.request<{ transaction: Transaction; insight: Insight }>('/transactions', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  updateTransaction(id: number, data: Partial<CreateTransactionDTO>) {
    return this.request<Transaction>(`/transactions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  deleteTransaction(id: number) {
    return this.request<void>(`/transactions/${id}`, {
      method: 'DELETE',
    });
  }

  // Dashboard
  getDashboardSummary(month: string) {
    return this.request<DashboardSummary>(`/dashboard/summary?month=${month}`);
  }

  getChartData(month: string, chartType: string) {
    return this.request<ChartData>(`/dashboard/chart-data?month=${month}&chartType=${chartType}`);
  }
}

// Uso
const api = new ApiClient(import.meta.env.VITE_API_URL);

// Registrar
const { token, user } = await api.register('user@example.com', 'Senha123!');
localStorage.setItem('token', token);

// Listar transações
const { transactions } = await api.getTransactions({ month: '2024-01' });

// Adicionar transação
const { transaction, insight } = await api.createTransaction({
  description: 'Almoço',
  amount: 35.50,
  type: 'expense',
  date: new Date().toISOString(),
});

// Atualizar
await api.updateTransaction(42, { amount: 40.00 });

// Deletar
await api.deleteTransaction(42);
```

### Com Axios (alternativa)

```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Interceptor: Adiciona token em todas as requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Uso
const { data } = await api.post('/transactions', {
  description: 'Almoço',
  amount: 35.50,
  type: 'expense',
  date: new Date().toISOString(),
});
```

---

## 🚨 Tratamento de Erros

```typescript
interface ApiError {
  error: string;
  code: string;
  details?: Record<string, unknown>;
}

try {
  const { transaction } = await api.createTransaction(data);
} catch (error) {
  const apiError = error as ApiError;
  if (apiError.code === 'EMAIL_ALREADY_EXISTS') {
    toast.error('Email já registrado');
  } else if (apiError.code === 'INVALID_TOKEN') {
    localStorage.removeItem('token');
    router.push('/login');
  } else {
    toast.error(apiError.error || 'Algo deu errado');
  }
}
```

---

## 📈 Rate Limiting

Em janelas de 15 minutos, com resposta `429 Too Many Requests` ao exceder:
- **Login**: 10 tentativas erradas por e-mail e 20 por IP. Logins corretos não contam.
- **Exclusão de conta**: 5 tentativas por usuário.

Os contadores ficam na memória da API e zeram quando ela reinicia.

---

**Próximo passo**: Leia [ROADMAP.md](./ROADMAP.md) para features futuras.
