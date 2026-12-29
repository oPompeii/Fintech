import { Router } from 'express';
import { cardController, installmentController } from '../controllers/cardController';
import { authMiddleware } from '../middleware/auth';

export const cardRoutes = Router();
cardRoutes.use(authMiddleware);
cardRoutes.get('/', cardController.get);
cardRoutes.put('/', cardController.save);
cardRoutes.delete('/', cardController.delete);

export const installmentRoutes = Router();
installmentRoutes.use(authMiddleware);
installmentRoutes.get('/', installmentController.list);
installmentRoutes.post('/', installmentController.create);
installmentRoutes.delete('/:id', installmentController.delete);
