# 🤝 Contribuindo — Mini Fintech

Guia completo para contribuir ao projeto com qualidade e consistência.

---

## 🎯 Como Começar

### 1. Setup Inicial

```bash
# Fork o repositório no GitHub
git clone https://github.com/seu-usuario/mini-fintech.git
cd mini-fintech

# Criar branch de feature
git checkout -b feat/sua-feature

# Seguir instruções de SETUP.md para environment local
```

### 2. Escolher uma Tarefa

- ✅ Procure por issues com label `good first issue`
- 🚀 Ou escolha algo do [ROADMAP.md](./ROADMAP.md)
- 💬 Comente na issue: "Estou trabalhando nisto"

---

## 📋 Padrão de Commits

### Format de Commit Message

Use o padrão **Conventional Commits**:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
```
feat:     ✨ Nova feature
fix:      🐛 Correção de bug
refactor: ♻️  Refatoração de código
test:     ✅ Adição/mudança de testes
docs:     📚 Mudanças em documentação
style:    🎨 Alteração de estilos (CSS, formatação)
chore:    🔧 Mudanças em build, deps, etc
perf:     ⚡ Melhorias de performance
ci:       🔄 Mudanças em CI/CD
```

### Exemplos

**Boa**
```
feat(transactions): add AI categorization for expenses

Implement OpenAI integration to automatically categorize
new transactions. Uses gpt-3.5-turbo with optimized prompts
to ensure accurate categorization.

Closes #42
```

**Boa**
```
fix(auth): handle JWT expiration properly

Reset user state and redirect to login when token expires.
Previously caused silent failures.

Closes #15
```

**Boa**
```
docs(setup): add PostgreSQL troubleshooting section

Add common issues and solutions for PostgreSQL connection.
```

**Ruim**
```
fix bug
atualizar coisas
trabalho feito
```

---

## 🌿 Git Workflow

### Exemplo Completo

```bash
# 1. Atualizar main
git checkout main
git pull origin main

# 2. Criar branch de feature (a partir de main)
git checkout -b feat/add-budget-feature

# 3. Fazer mudanças
# ... editar arquivos ...
git add .
git commit -m "feat(budgets): create budget model and CRUD"

git add .
git commit -m "feat(budgets): add budget endpoints"

git add .
git commit -m "test(budgets): add budget tests"

# 4. Atualizar com main (se houve mudanças)
git fetch origin
git rebase origin/main

# 5. Push para origin
git push origin feat/add-budget-feature

# 6. Abrir Pull Request no GitHub
# - Title: "Add budget feature"
# - Description: (ver template abaixo)
```

### Branch Naming

```
feat/add-budgets              # Feature nova
fix/jwt-expiration            # Bug fix
refactor/transaction-service  # Refatoração
docs/api-documentation        # Documentação
chore/update-dependencies     # Dependências
```

---

## 📝 Pull Request Template

Ao abrir um PR, use este template:

```markdown
## 📝 Descrição
Breve descrição do que foi implementado.

## 🎯 Tipo de Mudança
- [ ] ✨ Nova feature
- [ ] 🐛 Bug fix
- [ ] ♻️ Refatoração
- [ ] 📚 Documentação
- [ ] ⚡ Performance

## ✅ Checklist
- [ ] Código segue o padrão do projeto
- [ ] Testes foram adicionados/atualizados
- [ ] Cobertura de testes mantém 80%+
- [ ] Documentação foi atualizada
- [ ] Sem breaking changes (ou descrito abaixo)
- [ ] Commit messages seguem Conventional Commits

## 🔗 Issues Relacionadas
Fecha #42

## 📸 Screenshots (se aplicável)
Adicionar screenshots de mudanças visuais.

## ⚠️ Breaking Changes (se houver)
Descrever mudanças que quebram compatibilidade.
```

---

## 🧹 Padrões de Código

### Backend (Node.js + Express)

#### 1. Sempre Tipar (TypeScript)

```typescript
// ✅ BOM
interface CreateTransactionDTO {
  description: string;
  amount: number;
  type: 'expense' | 'income';
  date: Date;
}

async function createTransaction(
  userId: number,
  data: CreateTransactionDTO
): Promise<Transaction> {
  // ...
}

// ❌ RUIM
async function createTransaction(userId, data) {
  // ...
}
```

#### 2. Usar Zod para Validação

```typescript
// ✅ BOM
import { z } from 'zod';

const transactionSchema = z.object({
  description: z.string().min(3).max(255),
  amount: z.number().positive(),
  type: z.enum(['expense', 'income']),
  date: z.string().datetime(),
});

app.post('/transactions', (req, res) => {
  const data = transactionSchema.parse(req.body); // Throws se inválido
  // ...
});

// ❌ RUIM
app.post('/transactions', (req, res) => {
  if (!req.body.description) res.status(400).json({error: '...'});
  if (!req.body.amount) res.status(400).json({error: '...'});
  // ... muita repetição
});
```

#### 3. Error Handling Centralizado

```typescript
// ✅ BOM
// middleware/errorHandler.ts
export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  logger.error(err);
  
  if (err instanceof ValidationError) {
    return res.status(400).json({ error: err.message });
  }
  if (err instanceof AuthenticationError) {
    return res.status(401).json({ error: err.message });
  }
  
  res.status(500).json({ error: 'Internal Server Error' });
}

// Em routes
app.use(errorHandler);

// ❌ RUIM
app.post('/transactions', async (req, res) => {
  try {
    // ...
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Server error' });
  }
});
```

#### 4. Separar Rotas → Controllers → Services

```typescript
// ✅ BOM
// routes/transactions.ts
router.post('/', authMiddleware, transactionController.create);

// controllers/transactionController.ts
export const transactionController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = transactionSchema.parse(req.body);
      const result = await transactionService.create(req.user.id, data);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  },
};

// services/transactionService.ts
export const transactionService = {
  async create(userId: number, data: CreateTransactionDTO) {
    const category = await aiService.categorize(data.description);
    return await db.transaction.create({
      ...data,
      userId,
      category,
    });
  },
};

// ❌ RUIM (lógica toda em routes)
app.post('/transactions', async (req, res) => {
  const data = req.body;
  const category = await openai.categorize(data.description);
  const result = await db.insert(...);
  res.json(result);
});
```

### Frontend (React)

#### 1. Componentes Funcionais com Hooks

```typescript
// ✅ BOM
import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { transactionService } from '../services/transactionService';

export function TransactionList() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const data = await transactionService.getAll();
      setTransactions(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <ul>
      {transactions.map((t) => (
        <li key={t.id}>{t.description}</li>
      ))}
    </ul>
  );
}

// ❌ RUIM
class TransactionList extends React.Component {
  state = { transactions: [] };
  
  componentDidMount() {
    fetch('/api/transactions')
      .then((r) => r.json())
      .then((data) => this.setState({ transactions: data }));
  }

  render() {
    return <div>{/* ... */}</div>;
  }
}
```

#### 2. Props Tipadas

```typescript
// ✅ BOM
interface TransactionItemProps {
  id: number;
  description: string;
  amount: number;
  category: string;
  onDelete: (id: number) => void;
}

export function TransactionItem({
  id,
  description,
  amount,
  category,
  onDelete,
}: TransactionItemProps) {
  return (
    <div>
      <h3>{description}</h3>
      <p>{category}</p>
      <p>${amount}</p>
      <button onClick={() => onDelete(id)}>Delete</button>
    </div>
  );
}

// ❌ RUIM
export function TransactionItem(props) {
  return <div>{props.description}</div>;
}
```

#### 3. Usar CSS Modules

```css
/* styles/Button.module.css */
.button {
  padding: 8px 16px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
}

.primary {
  background-color: #3b82f6;
  color: white;
}
```

```tsx
// components/Button.tsx
import { ReactNode } from 'react';
import styles from './Button.module.css';

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}

export function Button({ variant = 'primary', children }: ButtonProps) {
  return <button className={styles[variant]}>{children}</button>;
}
```

#### 4. Custom Hooks para Lógica Reutilizável

```typescript
// ✅ BOM
// hooks/useTransactions.ts
export function useTransactions(filters: TransactionFilters = {}) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await transactionService.getAll(filters);
      setTransactions(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    load();
  }, [load]);

  return { transactions, loading, error, reload: load };
}

// Usar em qualquer componente
function Dashboard() {
  const { transactions, loading } = useTransactions({ month: '2024-01' });
  
  if (loading) return <div>Loading...</div>;
  return <div>{transactions.length} transactions</div>;
}
```

---

## 🧪 Testes

### Backend (Jest)

```typescript
// tests/unit/services/aiService.test.ts
import { aiService } from '../../../src/services/aiService';

describe('aiService', () => {
  describe('categorize', () => {
    it('should categorize food expense correctly', async () => {
      const result = await aiService.categorize('Almoço no restaurante');
      expect(result).toBe('Food & Dining');
    });

    it('should throw error if description is empty', async () => {
      await expect(aiService.categorize('')).rejects.toThrow();
    });

    it('should handle API errors gracefully', async () => {
      jest.spyOn(openai.chat.completions, 'create').mockRejectedValue(
        new Error('API Error')
      );
      
      await expect(aiService.categorize('test')).rejects.toThrow('API Error');
    });
  });
});
```

### Frontend (Vitest + React Testing Library)

```typescript
// tests/unit/components/TransactionForm.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { TransactionForm } from '../../../src/components/TransactionForm';

describe('TransactionForm', () => {
  it('should submit form with valid data', async () => {
    const onSubmit = vi.fn();
    render(<TransactionForm onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText('Description'), {
      target: { value: 'Lunch' },
    });
    fireEvent.change(screen.getByLabelText('Amount'), {
      target: { value: '35.50' },
    });

    fireEvent.click(screen.getByText('Add'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        description: 'Lunch',
        amount: 35.50,
      });
    });
  });

  it('should show validation errors', async () => {
    render(<TransactionForm />);
    
    fireEvent.click(screen.getByText('Add'));

    await waitFor(() => {
      expect(screen.getByText('Description is required')).toBeInTheDocument();
    });
  });
});
```

---

## 📚 Documentação

### Adicionar JSDoc/TSDoc

```typescript
/**
 * Categoriza uma despesa usando IA
 * 
 * @param {string} description - Descrição da transação
 * @returns {Promise<string>} Categoria identificada
 * @throws {ValidationError} Se description está vazio
 * @throws {AIError} Se API da OpenAI falha
 * 
 * @example
 * const category = await categorize('Almoço no restaurante');
 * // Returns: 'Food & Dining'
 */
export async function categorize(description: string): Promise<string> {
  // ...
}
```

### Atualizar README

Se adicionar feature nova, atualize:
- ✅ README.md (adicionar na seção Features)
- ✅ API.md (adicionar endpoints)
- ✅ ARCHITECTURE.md (diagrama atualizado)
- ✅ ROADMAP.md (remover de backlog se concluído)

---

## ✅ Checklist Pré-Push

Antes de fazer push, verifique:

```bash
# 1. Linter sem erros
cd backend && npm run lint
cd frontend && npm run lint

# 2. Testes passando
npm run test
npm run test:coverage  # Verificar 80%+

# 3. Build sem erros
npm run build

# 4. Sem console.log ou debugger
grep -r "console.log\|debugger" src/

# 5. Commits bem formatados
git log --oneline -5

# 6. Arquivo .env não foi commitado
git status | grep ".env"  # Não deve aparecer
```

---

## 🚀 Submeter Pull Request

1. **Verifique checklist**
   - [ ] Código segue padrões
   - [ ] Testes foram adicionados
   - [ ] Documentação atualizada
   - [ ] Sem breaking changes

2. **Abra PR com template** (descrito acima)

3. **Aguarde review**
   - Responda comentários
   - Faça alterações solicitadas
   - Re-request review após mudanças

4. **Merge automático** (após aprovação)

---

## 📞 Perguntas Frequentes

### "Posso editar PR após submeter?"

Sim! Continue commitando normalmente. O PR atualiza automaticamente.

```bash
# Fazer mudanças baseado em feedback
git add .
git commit -m "refactor: address review comments"
git push origin feat/sua-feature
```

### "Como atualizar minha branch com main?"

```bash
git fetch origin
git rebase origin/main
git push origin feat/sua-feature --force-with-lease
```

### "Posso fazer rebase de commits?"

Sim! Antes de mergear:

```bash
git rebase -i origin/main

# Exemplo: juntar 3 commits em 1
# pick 1a2b3c Add feature
# squash 2b3c4d Fix typo
# squash 3c4d5e Update test

git push origin feat/sua-feature --force-with-lease
```

### "Como revertir um commit?"

```bash
# Criar novo commit que reverte
git revert <commit-hash>
git push origin main

# OU se ainda não foi pushed
git reset --soft HEAD~1  # Mantém mudanças
git reset --hard HEAD~1  # Descarta mudanças
```

---

## 🎓 Recursos Recomendados

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Workflow](https://www.atlassian.com/git/tutorials/comparing-workflows)
- [Clean Code JavaScript](https://github.com/ryanmcdermott/clean-code-javascript)
- [React Patterns](https://react-patterns.com/)

---

**Obrigado por contribuir!** 🙏 Sua ajuda é essencial para melhorar este projeto.

---

**Dúvidas?** Abra uma [GitHub Discussion](https://github.com/seu-usuario/mini-fintech/discussions) ou entre em contato.
