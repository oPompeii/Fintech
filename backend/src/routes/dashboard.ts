import { Router } from 'express';
import { transactionController } from '../controllers/transactionController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.get('/summary', transactionController.getDashboardSummary);
router.get('/categories', transactionController.getCategories);
router.get('/insights', transactionController.getInsights);

export default router;
