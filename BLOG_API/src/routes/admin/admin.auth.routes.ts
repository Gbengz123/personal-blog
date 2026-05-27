import { Router } from 'express';
import * as authController from '../../controllers/auth.controller.js';
import asyncHandler from '../../middleware/aynchHandler.js';

const authRouter = Router();

authRouter.post(
  '/login',
  asyncHandler(authController.authenticateUser('admin'))
);

export default authRouter;
