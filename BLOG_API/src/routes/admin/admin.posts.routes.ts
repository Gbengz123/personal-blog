import { Router } from 'express';
import * as postController from '../../controllers/post.controller.js';
import asyncHandler from '../../middleware/aynchHandler.js';
import validateSchema from '../../middleware/validateSchema.js';
import { SavePostSchema } from '../../zodSchemas/post.schema.js';

const postsRouter = Router();

postsRouter.get('/', asyncHandler(postController.getPosts));
postsRouter.post(
  '/create',
  validateSchema(SavePostSchema),
  asyncHandler(postController.createPost)
);
postsRouter.delete('/:id', asyncHandler(postController.deletePost));
postsRouter.get('/categories', asyncHandler(postController.getCategories));
postsRouter.get('/edit-post/:id', asyncHandler(postController.getSavePostData));
postsRouter.put(
  '/edit-post/:id',
  validateSchema(SavePostSchema),
  asyncHandler(postController.updatePost)
);



export default postsRouter;
