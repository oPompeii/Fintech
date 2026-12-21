# 📑 Índice — Mini Fintech

Sumário executivo e mapa de navegação da documentação do projeto.

---

## 🎯 Para Começar

### Você é **novo no projeto?**
1. Comece com **[README.md](./README.md)** — visão geral
2. Depois **[SETUP.md](./SETUP.md)** — instalar e rodar localmente
3. Finalmente **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** — atalhos úteis

### Você é **desenvolvedor?**
1. **[SETUP.md](./SETUP.md)** — ambiente local
2. **[ARCHITECTURE.md](./ARCHITECTURE.md)** — como tudo funciona
3. **[CONTRIBUTING.md](./CONTRIBUTING.md)** — padrões de código
4. **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** — organização de pastas

### Você quer **integrar a API?**
1. **[API.md](./API.md)** — documentação de endpoints
2. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** — exemplos rápidos

### Você está **fazendo deploy?**
1. **[SETUP.md](./SETUP.md)** — seção "Deploy na Nuvem"
2. **[ARCHITECTURE.md](./ARCHITECTURE.md)** — seção "Deploy & Infrastructure"

---

## 📚 Documentação Completa

### 1. 📘 [README.md](./README.md)
**Visão Geral do Projeto**

Tópicos:
- Objetivo e features
- Tech stack
- Quick start
- Estrutura de pastas (resumida)
- Links para documentação detalhada

**Tempo de leitura**: 5 min

---

### 2. 🏗️ [ARCHITECTURE.md](./ARCHITECTURE.md)
**Decisões Técnicas e Padrões**

Tópicos:
- Arquitetura geral (diagrama)
- Princípios de design
- Fluxos principais (Auth, Transações, Dashboard)
- Modelo de dados (ER diagram)
- Autenticação & Autorização
- Performance & Otimizações
- Estratégia de testes
- Deploy & Infrastructure
- Próximos passos (escalabilidade)

**Tempo de leitura**: 20 min

**Quando ler?**
- Entender como o sistema funciona
- Contribuir com feature nova
- Planejar escalabilidade

---

### 3. 🚀 [SETUP.md](./SETUP.md)
**Guia de Instalação Completo**

Tópicos:
- Pré-requisitos (Node, PostgreSQL, Git)
- Setup PostgreSQL (local ou Docker)
- Setup Backend (dependências, variáveis, migrações)
- Setup Frontend (dependências, variáveis)
- Teste fluxo completo
- Troubleshooting (erros comuns)
- Rodar testes
- Build para produção
- **Deploy na Nuvem** (Render, Vercel, RDS/PostgreSQL)

**Tempo de leitura**: 15 min (setup) + 10 min (troubleshooting se necessário)

**Quando seguir?**
- Setup inicial do projeto
- Resolver problema de conexão
- Deploy em produção

---

### 4. 🔌 [API.md](./API.md)
**Documentação de Endpoints REST**

Tópicos:
- Convenções (headers, status codes, erros)
- **Autenticação**: Register, Login, Logout, Get Me
- **Transações**: CRUD completo
- **Dashboard**: Summary, Chart Data
- **Health Check**
- Exemplos de uso (Fetch API, Axios)
- Tratamento de erros
- Rate limiting

**Formato**: Cada endpoint inclui:
- Request (curl)
- Body parameters
- Response (200/201)
- Errors (400/401/404/500)

**Tempo de leitura**: 20 min

**Quando ler?**
- Integrar frontend com backend
- Consumir API de outro cliente
- Entender validações

---

### 5. 🗺️ [ROADMAP.md](./ROADMAP.md)
**Features Futuras e Visão do Projeto**

Tópicos:
- Fases do desenvolvimento (MVP, Budgets, Mobile, Open Banking, Premium)
- Backlog priorizado
- Melhorias técnicas (Performance, Segurança, Infraestrutura)
- Métricas de sucesso
- Timeline 2024-2025
- Ideias revolucionárias
- Como contribuir com features

**Tempo de leitura**: 10 min (visão geral) + 15 min (features de interesse)

**Quando ler?**
- Escolher próxima feature
- Propor melhorias
- Entender direção do projeto

---

### 6. 📁 [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)
**Organização de Pastas e Padrões**

Tópicos:
- Estrutura completa de diretórios
  - Backend (routes, controllers, services, middleware, prisma, tests)
  - Frontend (components, pages, hooks, services, store, types)
- Convenções de nomenclatura
- Padrão de arquivo (routes, controllers, componentes)
- Estrutura de testes
- Dependências principais
- Best practices

**Tempo de leitura**: 15 min

**Quando ler?**
- Adicionar arquivo novo
- Entender onde colocar código
- Contribuir ao projeto

---

### 7. 🤝 [CONTRIBUTING.md](./CONTRIBUTING.md)
**Guia de Contribuição e Boas Práticas**

Tópicos:
- Como começar (fork, setup, escolher tarefa)
- **Padrão de commits** (Conventional Commits)
- **Git workflow** (branches, rebase, push)
- **Pull Request template** com checklist
- Padrões de código
  - Backend (TypeScript, Zod, Error Handling, Separação de Responsabilidades)
  - Frontend (Functional Components, Props Tipadas, CSS Modules, Custom Hooks)
- Escrita de testes (Jest, Vitest)
- Documentação de código
- Checklist pré-push
- FAQ

**Tempo de leitura**: 20 min

**Quando ler?**
- Antes de fazer seu primeiro commit
- Ao contribuir com feature
- Entender padrões do projeto

---

### 8. ⚡ [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)
**Cheat Sheet — Referência Rápida**

Tópicos:
- Startup commands (dev servers)
- Comandos úteis (migrações, testes, lint, build)
- Git workflow rápido
- Estrutura de arquivos (onde adicionar código)
- Autenticação (middleware, hooks)
- Fazer requisição API
- Template de componente React
- Banco de dados (adicionar campo)
- Troubleshooting rápido (tabela)
- Variáveis de ambiente essenciais
- Exemplos de commit messages
- Links úteis
- Dicas rápidas (extensions, CLI, scripts)

**Tempo de leitura**: 5 min (por seção consultada)

**Quando consultar?**
- Durante desenvolvimento
- Procurar atalho rapidinho
- Lembrar sintaxe

---

### 9. .env.example
**Template de Variáveis de Ambiente**

Contém:
- DATABASE_URL
- JWT_SECRET, JWT_EXPIRES_IN
- OPENAI_API_KEY, OPENAI_MODEL
- SERVER (PORT, NODE_ENV, CORS_ORIGIN)
- LOGGING
- Feature flags

**Como usar:**
```bash
cp .env.example .env
# Editar .env com seus valores
```

---

## 🗂️ Mapa Rápido

```
Novo no projeto?
├─ README.md (visão geral)
├─ SETUP.md (instalar)
└─ QUICK_REFERENCE.md (atalhos)

Desenvolvendo?
├─ ARCHITECTURE.md (entender sistema)
├─ PROJECT_STRUCTURE.md (organização)
├─ CONTRIBUTING.md (padrões)
└─ API.md (endpoints)

Integrando API?
├─ API.md (endpoints)
└─ QUICK_REFERENCE.md (exemplos)

Deploy?
├─ SETUP.md (seção Deploy)
└─ ARCHITECTURE.md (Infrastructure)

Próximas features?
├─ ROADMAP.md (features planejadas)
└─ CONTRIBUTING.md (como começar)
```

---

## 🎯 Guias por Tarefa

### "Quero rodar o projeto localmente"
1. [SETUP.md](./SETUP.md) — Pré-requisitos, backend, frontend
2. [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) — Comandos úteis

### "Quero criar novo endpoint"
1. [ARCHITECTURE.md](./ARCHITECTURE.md) — Entender fluxo
2. [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) — Estrutura de arquivos
3. [API.md](./API.md) — Documentar endpoint novo
4. [CONTRIBUTING.md](./CONTRIBUTING.md) — Padrões de código

### "Quero criar novo componente React"
1. [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) — Onde colocar
2. [CONTRIBUTING.md](./CONTRIBUTING.md) — Padrões (Props, Hooks)
3. [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) — Template de componente

### "Quero fazer deploy"
1. [SETUP.md](./SETUP.md) — Seção "Deploy na Nuvem"
2. [ARCHITECTURE.md](./ARCHITECTURE.md) — Seção "Deploy & Infrastructure"

### "Quero entender como funciona a autenticação"
1. [ARCHITECTURE.md](./ARCHITECTURE.md) — Fluxo de autenticação
2. [API.md](./API.md) — Endpoints de auth
3. [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) — Middleware e hooks

### "Quero adicionar feature de IA"
1. [ARCHITECTURE.md](./ARCHITECTURE.md) — Fluxo 2 (IA Categorização)
2. [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) — Padrão de serviço
3. [CONTRIBUTING.md](./CONTRIBUTING.md) — Padrões de código

### "Quero rodar testes"
1. [CONTRIBUTING.md](./CONTRIBUTING.md) — Seção "Testes"
2. [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) — Comandos de teste

### "Quero contribuir com código"
1. [CONTRIBUTING.md](./CONTRIBUTING.md) — Tudo!
2. [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) — Atalhos úteis

---

## 📊 Documentação por Nível

### 🟢 Iniciante
- [README.md](./README.md) — O que é o projeto
- [SETUP.md](./SETUP.md) — Como rodar
- [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) — Comandos básicos

### 🟡 Intermediário
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Como funciona
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) — Onde colocar código
- [API.md](./API.md) — Endpoints disponíveis
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Padrões de código

### 🔴 Avançado
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Decisões técnicas e escalabilidade
- [ROADMAP.md](./ROADMAP.md) — Features futuras e estratégia
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Best practices avançadas

---

## 🔍 Índice por Tópico

### Autenticação
- [README.md](./README.md) — Features de auth
- [ARCHITECTURE.md](./ARCHITECTURE.md) — JWT Flow
- [API.md](./API.md) — Endpoints /auth/*
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) — Estrutura de auth
- [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) — Middleware auth

### Transações
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Fluxo de transações
- [API.md](./API.md) — Endpoints /transactions
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) — Controllers/services
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Testes de transações

### IA (Categorização)
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Fluxo 2 com OpenAI
- [API.md](./API.md) — POST /transactions com IA
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) — aiService.js
- [.env.example](./.env.example) — OPENAI_API_KEY

### Dashboard
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Cálculos e insights
- [API.md](./API.md) — Endpoints /dashboard/*
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) — Components e hooks

### Banco de Dados
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Schema ER
- [SETUP.md](./SETUP.md) — Setup PostgreSQL
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) — prisma/
- [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) — Migrações rápido

### Deploy
- [SETUP.md](./SETUP.md) — Deploy na Nuvem (Render, Vercel)
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Infrastructure
- [README.md](./README.md) — Tech stack

### Testes
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Padrões de testes
- [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) — Comandos de teste
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Estratégia de testes

### Padrões de Código
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Backend e Frontend patterns
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) — Convenções
- [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) — Templates

### Git & Commits
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Conventional Commits
- [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) — Git workflow rápido

### Troubleshooting
- [SETUP.md](./SETUP.md) — Problemas de setup
- [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) — Erros comuns

---

## 📈 Ordem Recomendada de Leitura

1. **[README.md](./README.md)** (5 min) — Entender o projeto
2. **[SETUP.md](./SETUP.md)** (15 min) — Instalar e rodar
3. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** (5 min) — Atalhos úteis
4. **[ARCHITECTURE.md](./ARCHITECTURE.md)** (20 min) — Como funciona
5. **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** (15 min) — Organização
6. **[API.md](./API.md)** (20 min) — Endpoints
7. **[CONTRIBUTING.md](./CONTRIBUTING.md)** (20 min) — Padrões e boas práticas
8. **[ROADMAP.md](./ROADMAP.md)** (10 min) — Futuro do projeto

**Total**: ~2 horas de leitura para entendimento completo

---

## 🎓 Recursos Externos

- **Express.js**: https://expressjs.com
- **React**: https://react.dev
- **Prisma**: https://www.prisma.io/docs
- **PostgreSQL**: https://www.postgresql.org/docs
- **OpenAI API**: https://platform.openai.com/docs
- **Tailwind CSS**: https://tailwindcss.com
- **Conventional Commits**: https://www.conventionalcommits.org
- **Git Workflow**: https://www.atlassian.com/git/tutorials

---

## 🚀 Próximos Passos

✅ **Leitura completada?** Aqui está o que fazer:

1. **Clone e instale**: [SETUP.md](./SETUP.md)
2. **Explore o código**: [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)
3. **Teste endpoints**: [API.md](./API.md)
4. **Crie sua feature**: [CONTRIBUTING.md](./CONTRIBUTING.md)
5. **Propose melhorias**: [ROADMAP.md](./ROADMAP.md)

---

## 📞 Precisa de Ajuda?

- **Erro ao instalar?** → [SETUP.md - Troubleshooting](./SETUP.md#troubleshooting)
- **Dúvida sobre código?** → [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Como fazer X?** → Use `Ctrl+F` e procure por palavra-chave
- **Feature nova?** → [ROADMAP.md](./ROADMAP.md)

---

## 📝 Changelog

| Data | Mudança |
|------|---------|
| Jan 2024 | Documentação completa criada |
| - | README, ARCHITECTURE, SETUP, API |
| - | PROJECT_STRUCTURE, CONTRIBUTING, QUICK_REFERENCE |
| - | ROADMAP, INDEX (este arquivo) |

---

**Última atualização**: Janeiro 2024

**Mantido por**: Seu Nome

**Licença**: MIT

---

🎉 **Bem-vindo ao projeto Mini Fintech!** Boa sorte e divirta-se codificando!
