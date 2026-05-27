import { Router } from 'express';
import postsRouter from './admin.posts.routes.js';
import authRouter from './admin.auth.routes.js';
import commentsRouter from './admin.comments.routes.js';
import requireAuth from '../../middleware/requireAuth.js';

const adminRouter = Router();

adminRouter.use('/posts', requireAuth, postsRouter);
adminRouter.use('/:postId/comments', requireAuth, commentsRouter);
adminRouter.use('/auth', authRouter);

export default adminRouter;
