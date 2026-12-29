import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { accountController } from '../controllers/accountController';
import { authMiddleware } from '../middleware/auth';
import type { AuthRequest } from '../types';

const router = Router();

// Impede que alguém com a sessão aberta fique tentando adivinhar a senha
const deleteLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  keyGenerator: (req) => String((req as AuthRequest).user!.id),
  message: {
    error: 'Muitas tentativas. Aguarde 15 minutos e tente de novo.',
    code: 'TOO_MANY_REQUESTS',
  },
});

router.use(authMiddleware);

router.put('/ai-consent', accountController.setAiConsent);
router.get('/export', accountController.exportData);
router.delete('/', deleteLimiter, accountController.deleteAccount);

export default router;
