# 🚀 Setup — Mini Fintech

Guia completo para configurar o projeto localmente e fazer deploy.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter:

- **Node.js 18+** — [Download](https://nodejs.org)
  ```bash
  node --version  # Deve ser v18.0.0 ou maior
  ```

- **PostgreSQL 14+** — [Download](https://www.postgresql.org/download/)
  ```bash
  psql --version  # Deve ser 14+
  ```

- **Git** — [Download](https://git-scm.com)

- **OpenAI API key** — [Criar em platform.openai.com](https://platform.openai.com/api-keys)

- **Editor de código** — VS Code, WebStorm, ou similar

---

## 1️⃣ Clonar Repositório

```bash
git clone https://github.com/seu-usuario/mini-fintech.git
cd mini-fintech
```

---

## 2️⃣ Configurar PostgreSQL

### Opção A: PostgreSQL Local (Recomendado para desenvolvimento)

#### 2.1 Criar banco de dados
```bash
# Abrir psql
psql -U postgres

# Dentro do psql
CREATE DATABASE mini_fintech;
CREATE USER fintech_user WITH PASSWORD 'seu_senha_segura';
ALTER ROLE fintech_user SET client_encoding TO 'utf8';
ALTER ROLE fintech_user SET default_transaction_isolation TO 'read committed';
GRANT ALL PRIVILEGES ON DATABASE mini_fintech TO fintech_user;
\q
```

#### 2.2 Verificar conexão
```bash
psql -U fintech_user -d mini_fintech -c "SELECT version();"
```

### Opção B: Docker (Para ambiente isolado)

```bash
# Criar container PostgreSQL
docker run --name mini-fintech-db \
  -e POSTGRES_DB=mini_fintech \
  -e POSTGRES_USER=fintech_user \
  -e POSTGRES_PASSWORD=seu_senha_segura \
  -p 5432:5432 \
  -d postgres:15

# Verificar se está rodando
docker ps | grep mini-fintech-db
```

---

## 3️⃣ Setup Backend

### 3.1 Instalar dependências
```bash
cd backend
npm install
```

### 3.2 Configurar variáveis de ambiente
```bash
cp .env.example .env
```

**Edite `.env` com seus valores:**

```env
# Database
DATABASE_URL="postgresql://fintech_user:seu_senha_segura@localhost:5432/mini_fintech"

# JWT
JWT_SECRET="sua_chave_super_secreta_de_256_caracteres_aleatorios"
JWT_EXPIRES_IN="7d"

# OpenAI
OPENAI_API_KEY="sk-seu-api-key-aqui"
OPENAI_MODEL="gpt-3.5-turbo"

# Server
NODE_ENV="development"
PORT=5000
CORS_ORIGIN="http://localhost:5173"

# Optional: Logging
LOG_LEVEL="info"
```

**Como gerar JWT_SECRET seguro:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3.3 Executar migrações do Prisma

```bash
# Criar schema no banco
npx prisma migrate dev --name init

# Isso vai:
# - Executar o arquivo de migração
# - Criar as tabelas (User, Transaction)
# - Gerar o Prisma Client
```

### 3.4 (Opcional) Seed do banco com dados de teste

```bash
# Roda o script de seed em prisma/seed.ts
npx ts-node prisma/seed.ts
```

### 3.5 Iniciar servidor backend

```bash
npm run dev
```

**Esperado:**
```
✓ Server running on http://localhost:5000
✓ Connected to database
```

Teste a conexão:
```bash
curl http://localhost:5000/health
# Resposta: { "status": "ok" }
```

---

## 4️⃣ Setup Frontend

### 4.1 Instalar dependências
```bash
cd ../frontend
npm install
```

### 4.2 Configurar variáveis de ambiente
```bash
cp .env.example .env
```

**Edite `.env`:**
```env
VITE_API_URL=http://localhost:5000
VITE_APP_NAME="Mini Fintech"
```

### 4.3 Iniciar servidor dev
```bash
npm run dev
```

**Esperado:**
```
  VITE v5.0.0  ready in 245 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Abra **http://localhost:5173** no navegador.

---

## 5️⃣ Teste o Fluxo Completo

### 5.1 Criar conta
1. Clique em "Sign Up"
2. Entre email: `teste@exemplo.com`
3. Senha: `Senha123!`
4. Clique em "Register"

**Esperado**: Redireciona para Dashboard

### 5.2 Adicionar transação
1. Clique em "+ Add Transaction"
2. Descrição: "Almoço no restaurante"
3. Valor: 35.50
4. Tipo: Expense
5. Clique em "Add"

**Esperado**:
- Transação aparecer na lista
- Categoria será "Food & Dining" (via IA)
- Gráfico atualizar com novo valor

### 5.3 Visualizar insights
- Dashboard mostra total gasto
- Gráfico por categoria
- Insight textual: "Você gastou 10% a mais em alimentação esta semana"

---

## 🛠️ Troubleshooting

### ❌ Erro: "Cannot connect to database"

**Causa:** PostgreSQL não está rodando ou credenciais erradas

**Solução:**
```bash
# Verificar se PostgreSQL está rodando
sudo systemctl status postgresql  # Linux
brew services list              # macOS
# Windows: Services > PostgreSQL

# Verificar conexão
psql -U fintech_user -d mini_fintech -c "SELECT 1;"
```

### ❌ Erro: "OPENAI_API_KEY is not set"

**Causa:** Variável não configurada em .env

**Solução:**
```bash
# Obter key em https://platform.openai.com/api-keys
# Adicionar a .env
echo 'OPENAI_API_KEY=sk-seu-key' >> backend/.env
```

### ❌ Erro: "Port 5000 already in use"

**Solução:**
```bash
# Encontrar processo usando porta 5000
lsof -i :5000  # macOS/Linux
# Ou mudar porta em .env: PORT=5001
```

### ❌ Erro: "Prisma migration failed"

**Solução:**
```bash
# Resetar banco (CUIDADO: deleta dados)
cd backend
npx prisma migrate reset
```

### ❌ Frontend não conecta ao backend

**Causa:** CORS bloqueado ou URL errada

**Solução:**
```bash
# Verificar VITE_API_URL em frontend/.env
cat frontend/.env

# Verificar CORS_ORIGIN em backend/.env
cat backend/.env

# Devem corresponder:
# Frontend: VITE_API_URL=http://localhost:5000
# Backend: CORS_ORIGIN=http://localhost:5173
```

---

## 🧪 Rodar Testes

### Backend
```bash
cd backend

# Todos os testes
npm run test

# Com coverage
npm run test:coverage

# Modo watch (rerun ao editar)
npm run test:watch
```

### Frontend
```bash
cd frontend

# Todos os testes
npm run test

# Com coverage
npm run test:coverage

# Modo watch
npm run test:watch
```

---

## 📦 Build para Produção

### Backend
```bash
cd backend
npm run build

# Resultado: ./dist/
```

### Frontend
```bash
cd frontend
npm run build

# Resultado: ./dist/
```

---

## 🚀 Deploy na Nuvem

### Deploy Backend no Render

1. **Criar conta** em [render.com](https://render.com)

2. **Conectar repositório GitHub**

3. **Criar novo Web Service**:
   - Git repository: seu-repo/mini-fintech
   - Root directory: `backend`
   - Build command: `npm install && npx prisma migrate deploy`
   - Start command: `npm start`

4. **Configurar Environment Variables**:
   - DATABASE_URL: URL do PostgreSQL (Render cria automaticamente)
   - JWT_SECRET: Gerar novo
   - OPENAI_API_KEY: Sua chave
   - NODE_ENV: production
   - CORS_ORIGIN: `https://seu-dominio-frontend.vercel.app`

5. **Deploy**: Clique em "Deploy"

**URL gerada**: `https://seu-app-backend.onrender.com`

---

### Deploy Frontend no Vercel

1. **Criar conta** em [vercel.com](https://vercel.com)

2. **Conectar repositório GitHub**

3. **Selecionar projeto**:
   - Framework preset: Vite
   - Root directory: `frontend`

4. **Configurar Environment Variables**:
   - VITE_API_URL: `https://seu-app-backend.onrender.com`

5. **Deploy**: Vercel faz automaticamente ao fazer push

**URL gerada**: `https://seu-projeto-frontend.vercel.app`

---

### Setup PostgreSQL em Produção

**Opção 1: Render Database**
```bash
# Render cria DB automaticamente quando você cria um serviço
# Use a DATABASE_URL fornecida
```

**Opção 2: AWS RDS**
```bash
# 1. Criar RDS instance em https://aws.amazon.com
# 2. Configurar security group (permitir porta 5432)
# 3. Usar endpoint como DATABASE_URL
```

---

## 🔄 Fluxo de Desenvolvimento

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev

# Terminal 3 — (Opcional) Monitorar logs
tail -f backend/logs/app.log
```

**Workflow típico:**
1. Cria feature branch: `git checkout -b feat/nova-feature`
2. Faz mudanças no código
3. Testa localmente
4. Roda testes: `npm test`
5. Commit: `git commit -m "feat: add nova feature"`
6. Push: `git push origin feat/nova-feature`
7. Abre PR no GitHub
8. Deploy automático em produção ao fazer merge

---

## 📚 Próximos Passos

1. **Leia [API.md](./API.md)** — Documentação dos endpoints
2. **Leia [ARCHITECTURE.md](./ARCHITECTURE.md)** — Decisões de design
3. **Inicie desenvolvimento** — Crie uma feature branch
4. **Configure Git hooks** — Pre-commit linter e tests

---

## 🆘 Precisa de ajuda?

- **Erro no npm?** — `npm cache clean --force` e `npm install` novamente
- **Banco quebrado?** — `npx prisma migrate reset`
- **Porta ocupada?** — Mude em .env ou use `PORT=3000 npm start`
- **CORS error?** — Verifique CORS_ORIGIN no backend .env

---

**Pronto?** Abra http://localhost:5173 e comece! 🎉
