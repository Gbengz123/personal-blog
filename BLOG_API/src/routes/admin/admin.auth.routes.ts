import { Router } from 'express';
import * as authController from '../../controllers/auth.controller.js';
import asyncHandler from '../../middleware/aynchHandler.js';
import validateRequest from '../../middleware/validateRequest.js';
import { LoginSchema } from '../../zodSchemas/auth.schema.js';

const authRouter = Router();

authRouter.post(
  '/login',
  validateRequest({ body: LoginSchema }),
  asyncHandler(authController.authenticateUser('admin'))
);

export default authRouter;
