# 🏗️ Arquitetura — Mini Fintech

Este documento descreve as decisões arquiteturais, padrões de design e fluxos de dados do projeto.

## 📊 Visão Geral da Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend (Vite)                     │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Components │ Hooks │ State (Zustand) │ Services   │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP / JSON
                           ↓
┌──────────────────────────────────────────────────────────────┐
│              Node.js/Express Backend (REST API)              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Routes → Controllers → Services → Database           │   │
│  │ (Middleware: Auth JWT, Validation Zod)              │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────┬───────────────────────────────────────────┘
                   │ SQL
                   ↓
         ┌─────────────────────┐
         │  PostgreSQL         │
         │  (Prisma ORM)       │
         └─────────────────────┘
                   │
                   ↓
         ┌─────────────────────┐
         │  OpenAI API         │
         │  (Categorização)    │
         └─────────────────────┘
```

## 🎯 Princípios de Design

### 1. **Separação de Responsabilidades**
- **Controllers**: Lidam com HTTP (request/response)
- **Services**: Contêm lógica de negócio (IA, cálculos)
- **Middleware**: Autenticação, validação, error handling
- **Models**: Representam dados (Prisma schema)

### 2. **Type Safety**
- TypeScript 100% no backend e frontend
- Zod para validação com tipos derivados
- Tipos compartilhados entre front e back

### 3. **Clean Code**
- Funções pequenas e focadas
- Nomes descritivos (não `handleClick`, mas `handleDeleteTransaction`)
- DRY — não repetir lógica

### 4. **Security First**
- Senhas hasheadas com bcrypt
- JWT stateless (sem sessões no servidor)
- CORS restrito em produção
- Rate limiting

## 🔄 Fluxos Principais

### Fluxo 1: Autenticação (Login/Registro)

```
Frontend                          Backend                 Database
   │                                │                         │
   ├─ POST /auth/register ────────→ │                         │
   │  (email, password)             │                         │
   │                                ├─ Hash password (bcrypt) │
   │                                │                         │
   │                                ├─ INSERT user ──────────→│
   │                                │                         │
   │                   ←───── JWT ──┤                         │
   │                                │                         │
   └─ Store JWT (localStorage) ────→│                         │
```

**Implementação:**
```typescript
// Backend: POST /auth/register
export async function registerUser(email: string, password: string) {
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, password: hashedPassword }
  });
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET as string, {
    expiresIn: process.env.JWT_EXPIRES_IN ?? '7d'
  });
  return { token, user };
}

// Frontend: Hook customizado
const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    const { token, user } = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', token);
    setUser(user);
  };

  return { user, login, logout };
};
```

### Fluxo 2: Adicionar Transação com IA

```
Frontend                 Backend                 OpenAI      Database
   │                        │                       │            │
   ├─ POST /transactions ───→│ "Almoço no restaurante" │            │
   │  (description,amount)   │                       │            │
   │                         ├─ Chamar OpenAI API ──→│            │
   │                         │  (prompt: categorize) │            │
   │                   ←─────┤ "Food & Dining" ──────┤            │
   │                         │                       │            │
   │                         ├─ INSERT transaction ──→│            │
   │                    ├─ Calcular insights        │            │
   │  ← JSON response ──┤                           │            │
   │  (id, category,       │                           │            │
   │   insight)            │                           │            │
```

**Implementação:**
```typescript
// Backend: POST /transactions
export async function createTransaction(req: Request, res: Response) {
  // 1. Validar input
  const validated = transactionSchema.parse(req.body);

  // 2. Categorizar com IA
  const category = await categorizeWithAI(validated.description);

  // 3. Salvar no banco
  const transaction = await prisma.transaction.create({
    data: {
      ...validated,
      category,
      userId: req.user.id
    }
  });

  // 4. Calcular insight
  const insight = await generateInsight(req.user.id, category);

  // 5. Retornar
  res.json({ transaction, insight });
}

// Serviço de IA
async function categorizeWithAI(description: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-3.5-turbo",
    messages: [{
      role: "user",
      content: `Categorize esta despesa em uma das categorias: Food, Transport, Entertainment, Health, Shopping, Other. Responda apenas com o nome da categoria.\n\nDespesa: "${description}"`
    }]
  });
  return response.choices[0].message.content?.trim() ?? "Other";
}
```

### Fluxo 3: Visualizar Dashboard

```
Frontend                 Backend              Database
   │                        │                    │
   ├─ GET /transactions ────→│                    │
   │  ?month=2024-01        │                    │
   │                         ├─ SELECT * WHERE ──→│
   │                         │  month = 2024-01   │
   │                    ←────┤ Transactions ──────┤
   │                         │                    │
   │  ├─ Agrupar por categoria                   │
   │  ├─ Calcular totais                         │
   │  └─ Renderizar gráficos                     │
```

## 📊 Modelo de Dados

### Diagrama ER (Entity-Relationship)

```
┌─────────────────────────┐
│        User             │
├─────────────────────────┤
│ id (PK)                 │
│ email (UNIQUE)          │
│ password (hashed)       │
│ createdAt               │
│ updatedAt               │
└─────────────┬───────────┘
              │ 1:N
              ↓
┌─────────────────────────────────────┐
│      Transaction                    │
├─────────────────────────────────────┤
│ id (PK)                             │
│ userId (FK → User)                  │
│ description                         │
│ amount (decimal)                    │
│ type (expense/income)               │
│ category (Food, Transport, etc)     │
│ date                                │
│ createdAt                           │
└─────────────────────────────────────┘
```

### Schema Prisma

```prisma
model User {
  id        Int     @id @default(autoincrement())
  email     String  @unique
  password  String
  transactions Transaction[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Transaction {
  id          Int     @id @default(autoincrement())
  userId      Int
  user        User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  description String
  amount      Decimal @db.Decimal(10, 2)
  type        String  // "expense" ou "income"
  category    String  // "Food", "Transport", etc
  date        DateTime
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([userId])
  @@index([date])
}
```

## 🔐 Autenticação & Autorização

### JWT Flow

1. **Login**: User envia email/password
2. **Backend**: Valida, cria JWT com `{ id, email }`
3. **Frontend**: Armazena em localStorage
4. **Requests**: Envia JWT no header `Authorization: Bearer <token>`
5. **Middleware**: Valida JWT antes de processar

```typescript
// Middleware de autenticação
export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
    req.user = decoded as { id: number; email: string };
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
}
```

## ⚡ Performance & Otimizações

### Backend
- **Índices no banco**: `userId`, `date` para queries rápidas
- **Paginação**: Transações listadas em páginas de 50 items
- **Caching**: Redis (futuro) para insights mensais
- **Rate limiting**: 100 req/min por IP

### Frontend
- **Code splitting**: Lazy load de páginas com React.lazy
- **Memoization**: useCallback para callbacks em listas
- **Virtual scrolling**: Para listas com 1000+ items
- **Vite**: Bundle size otimizado

## 🧪 Estratégia de Testes

### Backend (Jest + Supertest)

```typescript
describe('POST /transactions', () => {
  it('should create transaction with AI categorization', async () => {
    const response = await request(app)
      .post('/transactions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        description: 'Lunch at restaurant',
        amount: 35.50,
        type: 'expense',
        date: new Date()
      });
    
    expect(response.status).toBe(201);
    expect(response.body.transaction.category).toBe('Food');
  });
});
```

### Frontend (Vitest + React Testing Library)

```typescript
test('should display transactions in chart', async () => {
  render(<Dashboard />);
  
  await waitFor(() => {
    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('$150.00')).toBeInTheDocument();
  });
});
```

## 🚀 Deploy & Infrastructure

### Backend (Render ou Heroku)
- Dockerfile para containerização
- Migrations automáticas no deploy
- Environment variables do Render dashboard
- Uptime monitoring

### Frontend (Vercel)
- Build com Vite
- Auto-deploy on push
- Preview deployments
- Analytics incluído

### Variáveis de Ambiente

**Backend (.env)**
```
DATABASE_URL=postgresql://user:pass@host/db
JWT_SECRET=seu-segredo-super-seguro
OPENAI_API_KEY=sk-...
NODE_ENV=production
```

**Frontend (.env)**
```
VITE_API_URL=https://api.seu-dominio.com
```

## 📈 Próximos Passos (Escalabilidade)

1. **Microserviços**: Separar IA em serviço dedicado
2. **Caching**: Redis para queries frequentes
3. **Message Queue**: Bull/RabbitMQ para processamento async
4. **Monitoring**: Sentry para erros, New Relic para performance
5. **GraphQL**: Migrar de REST para query language mais eficiente

## 🔍 Debugging & Logs

```typescript
// Backend: Winston logger
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// Em qualquer serviço
logger.info('Transaction created', { userId, category });
```

---

**Próximo passo**: Leia [SETUP.md](./SETUP.md) para configurar o ambiente.
