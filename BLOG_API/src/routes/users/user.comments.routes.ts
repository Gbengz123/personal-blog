import { Router } from 'express';
import * as commentController from '../../controllers/comment.controller.js';
import asyncHandler from '../../middleware/aynchHandler.js';
import validateRequest from '../../middleware/validateRequest.js';
import {
  CreateCommentSchema,
  UpdateCommentSchema,
} from '../../zodSchemas/comment.schema.js';
import { PostParamsSchema } from '../../zodSchemas/post.schema.js';

const userCommentsRouter = Router({ mergeParams: true });

userCommentsRouter.get(
  '/',
  asyncHandler(commentController.getCommentsByPostId)
);
userCommentsRouter.post(
  '/',
  validateRequest({ body: CreateCommentSchema }),
  asyncHandler(commentController.createComment)
);
userCommentsRouter.patch(
  '/:id',
  validateRequest({ params: PostParamsSchema, body: UpdateCommentSchema }),
  asyncHandler(commentController.updateComment)
);
userCommentsRouter.delete(
  '/:id',
  validateRequest({ params: PostParamsSchema }),
  asyncHandler(commentController.deleteComment)
);

export default userCommentsRouter;
