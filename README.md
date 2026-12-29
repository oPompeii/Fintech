# Mini Fintech

A full-stack personal finance app for tracking income, expenses and credit card installments, with optional AI insights.

[Live demo](https://mini-fintech-frontend.vercel.app) | [API reference](./doc/API.md) | [Architecture](./doc/ARCHITECTURE.md)

Mini Fintech is a personal portfolio project. The interface is in Brazilian Portuguese. Please use fictitious data in the demo.

## Features

- **Transactions:** record income and expenses, search by description and filter by type.
- **Dashboard:** balance, spending by category, monthly savings rate, and a daily, weekly or monthly cash flow chart.
- **Installments:** a purchase is split across credit card bills, and each installment counts as an expense on its due date.
- **Best purchase day:** calculated from the card's closing and due days. The app never asks for card numbers and does not connect to a bank.
- **AI insights:** short recommendations from Google Gemini, sent only after the user opts in.
- **Privacy:** data export, account deletion, and no cookies or third-party trackers.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, Zustand, Recharts, GSAP |
| Backend | Node.js, Express, TypeScript, Prisma, Zod |
| Database | PostgreSQL |
| Authentication | JWT, bcrypt |
| AI | Google Gemini, through its OpenAI-compatible endpoint |
| Testing | Jest and Supertest (backend), Vitest and Testing Library (frontend) |
| Hosting | Vercel (frontend), Render (API), Supabase (database) |

## Getting started

### Prerequisites

- Node.js 22
- Docker, or a local PostgreSQL instance
- A [Gemini API key](https://aistudio.google.com/app/apikey), only for the AI features

### 1. Clone the repository and start the database

```bash
git clone https://github.com/oPompeii/Fintech.git
cd Fintech
docker compose up -d
```

### 2. Configure and run the API

Create `backend/.env`:

```env
DATABASE_URL="postgresql://fintech_user:sua_senha_segura@localhost:5432/mini_fintech"
JWT_SECRET="replace-with-a-long-random-string"
CORS_ORIGIN="http://localhost:5173"
NODE_ENV="development"

# Optional: without it, the AI features stay off
GEMINI_API_KEY=""
```

The database password above is the local default from `docker-compose.yml`. Never commit the `.env` file.

```bash
cd backend
npm install
npx prisma migrate dev
npm run dev
```

The API runs at `http://localhost:5000`.

### 3. Run the frontend

In another terminal, from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` and create an account. To use an API at another address, set `VITE_API_URL` in `frontend/.env`.

## Scripts

Run these inside `backend/` or `frontend/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm test` | Run the test suite |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the production build |

## Project structure

```
backend/
  prisma/          Database schema and migrations
  src/
    routes/        API routes
    controllers/   Request handling and validation
    services/      Business rules and AI integration
    middleware/    Authentication, rate limiting and error handling
    utils/         Billing date calculations and JWT helpers
frontend/
  src/
    pages/         Application screens
    components/    UI components
    store/         Global state
    services/      API client
    utils/         Formatting and chart calculations
doc/               Detailed documentation
```

## Security and privacy

- Passwords are stored as bcrypt hashes.
- Every private query is scoped to the user ID in the token, never to one sent by the client.
- Repeated failed logins are blocked by email and by IP address.
- With consent, Gemini receives only totals and category sums for the insights, without the email or transaction descriptions.

## Documentation

The detailed guides are written in Portuguese.

| Document | Contents |
| --- | --- |
| [DEVELOPMENT.md](./DEVELOPMENT.md) | Development guide and troubleshooting |
| [doc/ARCHITECTURE.md](./doc/ARCHITECTURE.md) | Architecture decisions and data flow |
| [doc/API.md](./doc/API.md) | API endpoints |
| [doc/SETUP.md](./doc/SETUP.md) | Detailed setup |
| [doc/ROADMAP.md](./doc/ROADMAP.md) | Planned features |

## License

Released under the [MIT License](./LICENSE).

Developed by [Matheus Pompei](https://github.com/oPompeii).
