import { Response } from 'express';
import { accountService } from '../services/accountService';
import type { AuthRequest } from '../types';

// O authMiddleware garante req.user; erros assíncronos vão para o errorHandler
export const accountController = {
  async setAiConsent(req: AuthRequest, res: Response): Promise<void> {
    const user = await accountService.setAiConsent(req.user!.id, req.body.enabled);
    res.status(200).json({ success: true, data: user });
  },

  async exportData(req: AuthRequest, res: Response): Promise<void> {
    const data = await accountService.exportData(req.user!.id);
    res.set('Cache-Control', 'no-store');
    res.status(200).json({ success: true, data });
  },

  async deleteAccount(req: AuthRequest, res: Response): Promise<void> {
    await accountService.deleteAccount(req.user!.id, req.body.password);
    res.status(200).json({ success: true });
  },
};
