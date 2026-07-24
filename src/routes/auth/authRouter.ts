import express, { Router } from 'express';
import { AuthController } from '../../controllers/authController';
import { authMiddleware } from '../../middlewares/authMiddleware';

export const authRouter: Router = express.Router();
authRouter.post('/api/login', AuthController.login);
authRouter.post('/api/register', AuthController.register);
authRouter.delete('/api/logout', authMiddleware, AuthController.logout);

