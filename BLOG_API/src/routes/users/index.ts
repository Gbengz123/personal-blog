import { Router } from 'express';
import userPostsRouter from './user.posts.routes.js';
import userCommentsRouter from './user.comments.routes.js';
import userCategoriesRouter from './user.categories.routes.js';
import asyncHandler from '../../middleware/aynchHandler.js';
import * as homeController from '../../controllers/home.controller.js'
import optionalAuth from '../../middleware/optionalAuth.js';
import userAuthRouter from './user.auth.routes.js';

const userRouter = Router();

userRouter.use('/posts', userPostsRouter);
userRouter.use('/categories', userCategoriesRouter)
userRouter.use('/comments', optionalAuth, userCommentsRouter);
userRouter.use('/auth', userAuthRouter)
userRouter.get('/home', asyncHandler(homeController.getHome))

export default userRouter;
