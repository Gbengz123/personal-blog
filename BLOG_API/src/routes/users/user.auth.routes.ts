import { Router } from 'express';
import * as authController from '../../controllers/auth.controller.js';
import validateRequest from '../../middleware/validateRequest.js';
import { RegisterUserSchema, LoginSchema } from '../../zodSchemas/auth.schema.js';

const userAuthRouter = Router();

userAuthRouter.post(
  '/register',
  validateRequest({ body: RegisterUserSchema }),
  authController.registerUser
);

userAuthRouter.post(
  '/login',
  validateRequest({ body: LoginSchema }),
  authController.authenticateUser('user')
);

export default userAuthRouter;
