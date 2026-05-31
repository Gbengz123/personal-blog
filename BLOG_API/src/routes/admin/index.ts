import { Router } from 'express';
import postsRouter from './admin.posts.routes.js';
import authRouter from './admin.auth.routes.js';
import commentsRouter from './admin.comments.routes.js';
import requireAuth from '../../middleware/requireAuth.js';
import * as dashboardController from '../../controllers/dashboard.controller.js';
import asyncHandler from '../../middleware/aynchHandler.js';

const adminRouter = Router();

//adminRouter.get('/:id', requireAuth, asyncHandler(adminController.getAdmin));
adminRouter.use('/posts', requireAuth, postsRouter);
adminRouter.use('/:postId/comments', requireAuth, commentsRouter);
adminRouter.use(
  '/dashboard',
  requireAuth,
  asyncHandler(dashboardController.getDasboardData)
);
adminRouter.use('/auth', authRouter);

export default adminRouter;
