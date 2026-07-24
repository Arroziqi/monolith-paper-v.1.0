import express, { Router } from 'express';
import { UserController } from '../../controllers/userController';
import { adminMiddleware } from '../../middlewares/adminMiddleware';

export const userRouter: Router = express.Router();
userRouter.use(adminMiddleware);
userRouter.patch('/api/user/update', UserController.update);
userRouter.get('/api/user/get/:id', UserController.get);
userRouter.delete('/api/user/delete/:id', UserController.delete);
userRouter.get('/api/user/getAll', UserController.getAll);
userRouter.post('/api/user/create', UserController.create);

