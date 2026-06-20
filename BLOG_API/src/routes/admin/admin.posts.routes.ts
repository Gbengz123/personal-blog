import { Router } from 'express';
import * as postController from '../../controllers/post.controller.js';
import asyncHandler from '../../middleware/aynchHandler.js';
import validateRequest from '../../middleware/validateRequest.js';
import {
  GetPostsQuerySchema,
  PostParamsSchema,
  SavePostSchema,
} from '../../zodSchemas/post.schema.js';

const postsRouter = Router();

postsRouter.get(
  '/',
  validateRequest({ query: GetPostsQuerySchema }),
  asyncHandler(postController.getPosts)
);
postsRouter.post(
  '/create',
  validateRequest({ body: SavePostSchema }),
  asyncHandler(postController.createPost)
);
postsRouter.delete(
  '/:id',
  validateRequest({ params: PostParamsSchema }),
  asyncHandler(postController.deletePost)
);
postsRouter.get('/categories', asyncHandler(postController.getCategories));
postsRouter.get(
  '/edit-post/:id',
  validateRequest({ params: PostParamsSchema }),
  asyncHandler(postController.getSavePostData)
);
postsRouter.patch(
  '/edit-post/:id',
  validateRequest({ body: SavePostSchema, params: PostParamsSchema }),
  asyncHandler(postController.updatePost)
);

export default postsRouter;
