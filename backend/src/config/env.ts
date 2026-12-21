import dotenv from 'dotenv';

dotenv.config();

export const env = {
  // Server
  PORT: parseInt(process.env.PORT ?? '5000', 10),
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  CORS_ORIGINS: (process.env.CORS_ORIGIN ?? 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),

  // Database
  DATABASE_URL: process.env.DATABASE_URL ?? '',

  // JWT
  JWT_SECRET: process.env.JWT_SECRET ?? 'your-secret-key',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? '7d',

  // Gemini (IA gratuita, via endpoint compatível com OpenAI)
  GEMINI_API_KEY: process.env.GEMINI_API_KEY ?? '',
  GEMINI_MODEL: process.env.GEMINI_MODEL ?? 'gemini-2.5-flash',

  // Logging
  LOG_LEVEL: process.env.LOG_LEVEL ?? 'info',

  // Utilities
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
};

// Validações críticas
if (!env.DATABASE_URL) {
  throw new Error('DATABASE_URL não está configurada');
}

if (!env.JWT_SECRET) {
  throw new Error('JWT_SECRET não está configurada');
}

if (!env.GEMINI_API_KEY) {
  console.warn('GEMINI_API_KEY não está configurada - AI features desabilitadas');
}
