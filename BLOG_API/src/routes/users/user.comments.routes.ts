import { Router } from 'express';
import * as commentController from '../../controllers/comment.controller.js';
import asyncHandler from '../../middleware/aynchHandler.js';
import validateRequest from '../../middleware/validateRequest.js';
import { CreateCommentSchema } from '../../zodSchemas/comment.schema.js';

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
userCommentsRouter.put(
  '/:commentId',
  asyncHandler(commentController.updateComment)
);
userCommentsRouter.delete(
  '/:commentId',
  asyncHandler(commentController.deleteComment)
);

export default userCommentsRouter;
