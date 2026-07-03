import { Router } from 'express';
import * as postController from '../../controllers/post.controller.js';
import asyncHandler from '../../middleware/aynchHandler.js';
import validateRequest from '../../middleware/validateRequest.js';
import {
  GetPostsQuerySchema,
  PostCommentsQuerySchema,
  PostParamsSchema,
} from '../../zodSchemas/post.schema.js';
import optionalAuth from '../../middleware/optionalAuth.js';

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

userPostsRouter.get(
  '/:id/comments',
  optionalAuth,
  validateRequest({ params: PostParamsSchema, query: PostCommentsQuerySchema }),
  asyncHandler(postController.getPostComments)
);

export default userPostsRouter;
