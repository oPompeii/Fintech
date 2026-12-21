import { Router } from 'express';
import { transactionController } from '../controllers/transactionController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// Middleware de autenticação para todas as rotas
router.use(authMiddleware);

// Transações
router.post('/', transactionController.create);
router.get('/', transactionController.list);
router.get('/:id', transactionController.getById);
router.delete('/:id', transactionController.delete);

// Dashboard
router.get('/dashboard/summary', transactionController.getDashboardSummary);

export default router;
