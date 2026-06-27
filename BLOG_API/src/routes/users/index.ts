import { Router } from 'express';
import userPostsRouter from './user.posts.routes.js';
import userCommentsRouter from './user.comments.routes.js';
import userCategoriesRouter from './user.categories.routes.js';
import asyncHandler from '../../middleware/aynchHandler.js';
import * as homeController from '../../controllers/home.controller.js'

const userRouter = Router();

userRouter.use('/posts', userPostsRouter);
userRouter.use('/categories', userCategoriesRouter)
userRouter.use('/:postId/comments', userCommentsRouter);
userRouter.get('/home', asyncHandler(homeController.getHome))

export default userRouter;
