import { Router } from 'express';
import * as commentController from '../../controllers/comment.controller.js';
import asyncHandler from '../../middleware/aynchHandler.js';
import validateRequest from '../../middleware/validateRequest.js';
import { PostParamsSchema } from '../../zodSchemas/post.schema.js';
import { ApproveCommentSchema, GetCommentsQuerySchema } from '../../zodSchemas/comment.schema.js';

const adminCommentsRouter = Router();

adminCommentsRouter.get('/', validateRequest({ query: GetCommentsQuerySchema }), asyncHandler(commentController.getComments));
adminCommentsRouter.get('/stats', asyncHandler(commentController.getCommentStats))
//adminCommentsRouter.get('/post/:postId', getPostComments); //For getting comments under particular post
adminCommentsRouter.patch(
  '/:id/approve',
  validateRequest({ params: PostParamsSchema, body: ApproveCommentSchema}),
  asyncHandler(commentController.approveComment)
);
adminCommentsRouter.delete(
  '/:id',
  validateRequest({ params: PostParamsSchema }),
  asyncHandler(commentController.deleteComment)
);


export default adminCommentsRouter;
