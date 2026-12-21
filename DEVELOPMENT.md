# 🛠️ Guia de Desenvolvimento

Instruções para desenvolver o Mini Fintech localmente.

## 📋 Pré-requisitos

- **Node.js 18+** — [Download](https://nodejs.org)
- **Docker & Docker Compose** — [Download](https://www.docker.com/products/docker-desktop)
- **Git** — [Download](https://git-scm.com)
- **OpenAI API Key** (opcional) — [Criar](https://platform.openai.com/api-keys)

## 🚀 Setup Inicial

### Opção 1: Script Automático (Recomendado)

**Windows (PowerShell):**

```powershell
# Abra PowerShell como administrador na raiz do projeto
.\setup.ps1
```

**Linux/macOS:**

```bash
chmod +x setup.sh
./setup.sh
```

O script vai:
1. ✅ Instalar dependências (npm install)
2. ✅ Configurar variáveis de ambiente (.env)
3. ✅ Iniciar PostgreSQL com Docker
4. ✅ Executar migrações do banco
5. ✅ Popular com dados de teste (opcional)

### Opção 2: Manual

```bash
# Backend
cd backend
npm install
cp .env.example .env  # Editar com suas credenciais
npm run db:migrate
npm run db:seed

# Frontend
cd frontend
npm install
cp .env.example .env
```

## 🏃 Executar Localmente

### Terminal 1 — Backend

```bash
cd backend
npm run dev

# Esperado:
# ✓ Server running on http://localhost:5000
```

### Terminal 2 — Frontend

```bash
cd frontend
npm run dev

# Esperado:
# ➜  Local:   http://localhost:5173/
```

### Terminal 3 (Opcional) — Banco de dados

```bash
cd . # (raiz)
docker-compose up
# Ou gerenciar via Docker Desktop
```

## 📖 Estrutura para Desenvolvimento

```
mini-fintech/
├── backend/              # API REST
│   ├── src/
│   │   ├── config/       # Configurações
│   │   ├── middleware/   # Middlewares
│   │   ├── controllers/  # Handlers de rotas
│   │   ├── services/     # Lógica de negócio
│   │   ├── routes/       # Definição de rotas
│   │   ├── utils/        # Funções auxiliares
│   │   ├── types/        # Tipos TypeScript
│   │   ├── app.ts        # App Express
│   │   └── server.ts     # Entrada
│   └── prisma/
│       ├── schema.prisma # Schema do BD
│       └── seed.ts       # Dados iniciais
│
├── frontend/             # React App
│   ├── src/
│   │   ├── components/   # Componentes React
│   │   ├── pages/        # Páginas
│   │   ├── hooks/        # Custom hooks
│   │   ├── services/     # Serviços (API, etc)
│   │   ├── store/        # Estado (Zustand)
│   │   ├── types/        # Tipos TypeScript
│   │   ├── App.tsx       # Componente raiz
│   │   └── main.tsx      # Entrada
│   └── index.html
│
└── doc/                  # Documentação
```

## ⌨️ Comandos Úteis

### Backend

```bash
cd backend

# Desenvolvimento
npm run dev              # Iniciar com hot-reload
npm run build            # Compilar para produção
npm start                # Rodar build

# Testes
npm run test             # Rodar testes
npm run test:watch       # Watch mode
npm run test:coverage    # Com cobertura

# Banco de dados
npm run db:migrate       # Criar migração + aplicar
npm run db:reset         # ⚠️ Deletar tudo
npm run db:seed          # Popular com dados
npm run db:studio        # GUI do Prisma

# Linting
npm run lint             # Verificar
npm run lint:fix         # Corrigir
```

### Frontend

```bash
cd frontend

# Desenvolvimento
npm run dev              # Iniciar Vite dev server
npm run build            # Build para produção
npm run preview          # Preview do build

# Testes
npm run test             # Rodar testes
npm run test:watch       # Watch mode
npm run test:coverage    # Com cobertura

# Linting
npm run lint             # Verificar
npm run lint:fix         # Corrigir
```

## 🔗 URLs Úteis

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000
- **Backend Health:** http://localhost:5000/health
- **Prisma Studio:** http://localhost:5555 (quando rodando `npm run db:studio`)

## 📝 Fluxo de Desenvolvimento

### 1. Criar feature branch

```bash
git checkout -b feat/minha-feature
```

### 2. Fazer mudanças

**Backend:**

```
src/
├── routes/transactions.ts      # Adicionar rota
├── controllers/transactionController.ts  # Lógica
└── services/transactionService.ts  # Regra de negócio
```

**Frontend:**

```
src/
├── pages/MyPage.tsx            # Nova página
├── components/MyComponent.tsx   # Novo componente
├── hooks/useMyHook.ts          # Custom hook
└── services/myService.ts       # Serviço (API, etc)
```

### 3. Testes

```bash
# Backend
cd backend
npm run test

# Frontend
cd frontend
npm run test
```

### 4. Linting

```bash
# Backend
cd backend
npm run lint:fix

# Frontend
cd frontend
npm run lint:fix
```

### 5. Commit com padrão

```bash
git add .
git commit -m "feat(transactions): adicionar nova rota"
# feat | fix | docs | refactor | test | chore | style | perf
```

### 6. Push e PR

```bash
git push origin feat/minha-feature
```

Vá ao GitHub e abra um Pull Request.

## 🐛 Troubleshooting

### Erro: "Cannot connect to database"

```bash
# Verificar se Docker está rodando
docker ps

# Se não:
docker-compose up -d

# Verificar logs
docker-compose logs postgres
```

### Erro: "Port 5000/5173 already in use"

```bash
# Opção 1: Matar o processo
# Windows
Get-Process -Name node | Stop-Process -Force

# Linux/Mac
lsof -i :5000
kill -9 <PID>

# Opção 2: Mudar porta em .env
PORT=5001
```

### Erro: "Migration failed"

```bash
# Reset completo (⚠️ apaga tudo)
cd backend
npm run db:reset

# Refazer
npm run db:migrate
npm run db:seed
```

### TypeScript errors no IDE

- Feche e reabra o editor
- Execute: `npm run build` para ver erros reais
- Limpe node_modules: `rm -rf node_modules && npm install`

## 📚 Documentação

- **[README.md](./README.md)** — Overview geral
- **[doc/SETUP.md](./doc/SETUP.md)** — Setup detalhado
- **[doc/ARCHITECTURE.md](./doc/ARCHITECTURE.md)** — Decisões de arquitetura
- **[doc/API.md](./doc/API.md)** — Endpoints da API
- **[doc/CONTRIBUTING.md](./doc/CONTRIBUTING.md)** — Guia para contribuidores
- **[backend/README.md](./backend/README.md)** — Backend específico
- **[frontend/README.md](./frontend/README.md)** — Frontend específico

## 🎯 Próximas Features

Veja [doc/ROADMAP.md](./doc/ROADMAP.md) para o roadmap de features futuras.

## 💡 Dicas

### Debug Backend

Use `console.log()` ou breakpoints:

```typescript
console.log('Debug:', variavel);
```

Com VSCode: configure `.vscode/launch.json` para debug com ts-node.

### Debug Frontend

Use DevTools do navegador (F12) ou extensões como React DevTools.

### Variáveis de Ambiente

Todas em `.env` — nunca commit `.env` real, sempre use `.env.example`.

```bash
# Verificar que está sendo lido:
cd backend && node -e "require('dotenv').config(); console.log(process.env.DATABASE_URL)"
```

### Performance

- **Backend:** Use `npm run test:coverage` para ver partes não testadas
- **Frontend:** Use DevTools Performance tab para profiling

## 🚀 Próximo passo

Quer que eu:

1. Crie um **Postman Collection** para testar a API?
2. Configure **IDE debugger** (VSCode launch.json)?
3. Adicione **más práticas de segurança** (CSRF, XSS)?
4. Configure **pre-commit hooks** com Husky?

---

**Pronto para desenvolver?** Siga o [Setup Inicial](#-setup-inicial) e comece! 🎉
