import { Router } from 'express';
import * as postController from '../../controllers/post.controller.js';
import asyncHandler from '../../middleware/aynchHandler.js';
import validateRequest from '../../middleware/validateRequest.js';
import {
  GetPostsQuerySchema,
  PostParamsSchema,
} from '../../zodSchemas/post.schema.js';

const userPostsRouter = Router();

userPostsRouter.get(
  '/',
  validateRequest({ query: GetPostsQuerySchema }),
  asyncHandler(postController.getPosts)
);
userPostsRouter.get(
  '/:id',
  validateRequest({ params: PostParamsSchema }),
  asyncHandler(postController.getPostById)
);

export default userPostsRouter;
