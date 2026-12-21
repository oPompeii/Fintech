# ⚡ Quick Reference — Mini Fintech

Cheat sheet rápido com os comandos e padrões mais usados.

---

## 🚀 Startup

```bash
# Terminal 1 — Backend
cd backend
npm run dev
# http://localhost:5000

# Terminal 2 — Frontend
cd frontend
npm run dev
# http://localhost:5173

# Terminal 3 — Monitorar banco (optional)
npx prisma studio
# http://localhost:5555
```

---

## 🔧 Comandos Úteis

### Backend

```bash
# Migrações
npx prisma migrate dev --name "add feature"    # Criar migração
npx prisma migrate reset                       # Reset banco (⚠️ deleta dados)
npx prisma db seed                             # Popular dados de teste
npx prisma studio                              # GUI do banco

# Testes
npm run test                                   # Rodar testes
npm run test:watch                             # Watch mode
npm run test:coverage                          # Coverage report

# Linting
npm run lint                                   # Verificar
npm run lint:fix                               # Corrigir automaticamente

# Build
npm run build                                  # Build para produção
npm start                                      # Rodar build local
```

### Frontend

```bash
# Testes
npm run test                                   # Rodar testes
npm run test:watch                             # Watch mode
npm run test:coverage                          # Coverage

# Linting
npm run lint                                   # Verificar
npm run lint:fix                               # Corrigir

# Build
npm run build                                  # Build para produção
npm run preview                                # Preview do build

# Development
npm run dev                                    # Dev server
npm run dev -- --host 0.0.0.0                  # Acessar de outro PC
```

---

## 📝 Git Workflow Rápido

```bash
# Criar feature
git checkout -b feat/minha-feature

# Fazer mudanças e commit
git add .
git commit -m "feat: adicionar nova feature"

# Atualizar com main
git fetch origin
git rebase origin/main

# Push
git push origin feat/minha-feature

# Abrir PR no GitHub (ou GitHub CLI)
gh pr create --web
```

---

## 🏗️ Estrutura de Arquivos

```
Adicionar endpoint?          → src/routes/ + src/controllers/ + src/services/
Adicionar componente React?  → src/components/
Adicionar página?           → src/pages/
Adicionar hook?             → src/hooks/
Adicionar teste?            → tests/ (espelhar estrutura de src/)
```

---

## 🔐 Autenticação

### Backend Middleware
```typescript
// Proteger rota
import { authMiddleware } from '../middleware/authMiddleware';

router.get('/protected', authMiddleware, controller.action);

// req.user.id está disponível
```

### Frontend Hook
```tsx
const { user, login, logout } = useAuth();

// Redirecionar se não autenticado
if (!user) return <Navigate to="/login" />;
```

---

## 📡 Fazer Requisição API

### Backend
```typescript
// Criar novo endpoint
router.post('/transactions', authMiddleware, async (req: Request, res: Response) => {
  const data = transactionSchema.parse(req.body); // Validar
  const result = await transactionService.create(req.user.id, data);
  res.status(201).json(result);
});
```

### Frontend
```typescript
// Usar serviço
const { data } = await api.post('/transactions', {
  description: 'Almoço',
  amount: 35.50,
  type: 'expense',
  date: new Date()
});

// Ou com hook customizado
const { transactions, loading } = useTransactions();
```

---

## 🧪 Testes Rápido

### Backend
```typescript
import { request } from 'supertest';
import app from '../src/app';

describe('Transactions', () => {
  it('should create transaction', async () => {
    const res = await request(app)
      .post('/transactions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        description: 'Lunch',
        amount: 35.50,
        type: 'expense',
        date: new Date()
      });
    
    expect(res.status).toBe(201);
    expect(res.body.transaction).toHaveProperty('id');
  });
});
```

### Frontend
```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from '../components/LoginForm';

it('should submit form', async () => {
  render(<LoginForm />);
  
  await userEvent.type(screen.getByLabelText('Email'), 'test@test.com');
  await userEvent.type(screen.getByLabelText('Password'), 'Senha123!');
  await userEvent.click(screen.getByText('Login'));
  
  expect(screen.getByText('Welcome')).toBeInTheDocument();
});
```

---

## 🎨 Componente React Template

```tsx
import { useState, useEffect } from 'react';
import styles from './MyComponent.module.css';

interface MyComponentProps {
  prop1: string;
  onAction: () => void;
}

/**
 * Descrição do componente
 */
export function MyComponent({ prop1, onAction }: MyComponentProps) {
  const [state, setState] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Lógica ao montar
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className={styles.container}>
      {/* Conteúdo */}
    </div>
  );
}
```

---

## 📊 Banco de Dados

### Adicionar Campo Novo

```prisma
// schema.prisma
model Transaction {
  // ... campos existentes ...
  newField String?     // Novo campo (opcional)
}
```

```bash
# Criar migração
npx prisma migrate dev --name "add newField to transaction"

# Será criado arquivo em prisma/migrations/
```

---

## 🚨 Troubleshooting Rápido

| Problema | Solução |
|----------|---------|
| `Port 5000 already in use` | `lsof -i :5000` e kill ou mudar PORT em .env |
| `Cannot connect to database` | Verificar `psql -U fintech_user -d mini_fintech` |
| `OPENAI_API_KEY not set` | Adicionar em `.env` |
| `Tests falham` | `npm run test -- --clearCache` |
| `Module not found` | `npm install` e `npm ci` |
| `CORS error` | Verificar `CORS_ORIGIN` em `backend/.env` |
| `Token inválido` | Fazer login novamente (JWT expirou) |

---

## 📋 Checklist Pré-Commit

```bash
# ✅ Antes de fazer commit:
npm run lint:fix           # Corrigir formatação
npm run test               # Rodar testes
npm run build              # Verificar build
git add .                  # Stage changes
git commit -m "type: mensagem" # Conventional commit
```

---

## 🔑 Variáveis de Ambiente Essenciais

```env
# Backend .env
DATABASE_URL=postgresql://user:pass@localhost:5432/db
JWT_SECRET=sua_chave_aleatoria
OPENAI_API_KEY=sk-...

# Frontend .env
VITE_API_URL=http://localhost:5000
```

---

## 🎯 Commit Message Exemplos

```
feat(auth): add login endpoint
fix(transactions): handle null dates
refactor(services): simplify aiService
test(auth): add login tests
docs(api): update endpoints documentation
style(components): format code with prettier
chore(deps): update dependencies
```

---

## 📚 Documentação Rápida

| Necessidade | Arquivo |
|-------------|---------|
| Instalar projeto | [SETUP.md](./SETUP.md) |
| Estrutura pastas | [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) |
| Endpoints API | [API.md](./API.md) |
| Arquitetura | [ARCHITECTURE.md](./ARCHITECTURE.md) |
| Features futuras | [ROADMAP.md](./ROADMAP.md) |
| Contribuir | [CONTRIBUTING.md](./CONTRIBUTING.md) |

---

## 🔗 Links Úteis

- **GitHub**: https://github.com/seu-usuario/mini-fintech
- **Documentação Express**: https://expressjs.com
- **React Docs**: https://react.dev
- **Prisma Docs**: https://www.prisma.io/docs
- **OpenAI API**: https://platform.openai.com
- **Tailwind CSS**: https://tailwindcss.com

---

## 💡 Dicas Rápidas

### VSCode Extensions
```
- Prettier (formatter)
- ESLint (linter)
- Thunder Client (testar APIs)
- SQLTools (trabalhar com PostgreSQL)
- REST Client (testar endpoints)
```

### GitHub CLI (útil)
```bash
# Criar PR
gh pr create --web

# View PR
gh pr view

# Check PR status
gh pr status
```

### Package.json Scripts Úteis
```json
{
  "scripts": {
    "dev": "ts-node-dev --respawn src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "lint": "eslint src --ext .ts",
    "lint:fix": "eslint src --ext .ts --fix",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}
```

---

## 🎓 Atalhos Terminais

```bash
# Criar arquivo com conteúdo
cat > arquivo.txt << 'EOF'
conteúdo
aqui
EOF

# Buscar em arquivos
grep -r "texto" src/

# Ver últimos commits
git log --oneline -n 10

# Ver mudanças não commitadas
git diff
git diff --cached

# Desfazer último commit (local)
git reset --soft HEAD~1

# Limpar branches deletadas remotamente
git fetch --prune
```

---

## ⏱️ Tempo Médio de Tarefas

| Tarefa | Tempo |
|--------|-------|
| Setup local | 20 min |
| Criar endpoint simples | 15 min |
| Criar componente React | 10 min |
| Adicionar testes | 10-20 min |
| Deploy para produção | 5 min |

---

## 🚀 Deploy Rápido

```bash
# Backend (Render)
git push origin main  # Auto-deploy

# Frontend (Vercel)
git push origin main  # Auto-deploy

# Verificar status
# Backend: https://seu-app-backend.onrender.com/health
# Frontend: https://seu-app-frontend.vercel.app
```

---

**Salve este arquivo para referência rápida!** 📌

---

**Última atualização**: Janeiro 2024
