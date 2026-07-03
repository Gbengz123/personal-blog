import * as commentService from '../services/prisma/comment.service.js';
import { Request, Response } from 'express';
import {
  ApproveComment,
  CreateComment,
  GetCommentsQuery,
  UpdateComment,
} from '../types/coment.types.js';
import { PostsParams } from '../types/post.types.js';
import { sendNewCommentEmail } from '../services/email/templates/newComment.js';

export async function getComments(req: Request, res: Response) {
  const query = req.validatedQuery as GetCommentsQuery;

  const { page, limit, search, status, authorType } = query;

  const comments = await commentService.getComments({
    page,
    limit,
    search,
    status,
    authorType,
  });

  res.status(200).json(comments);
}

export async function getCommentStats(req: Request, res: Response) {
  const commentStats = await commentService.getCommentsStats();

  res.status(200).json(commentStats);
}

export async function approveComment(req: Request, res: Response) {
  const params = req.validatedParams as PostsParams;
  const body = req.validatedBody as ApproveComment;

  const { id } = params;
  const { status } = body;

  const comment = await commentService.approveComment(id, status);

  res.json(comment);
}

export async function createComment(req: Request, res: Response) {
  const { postId, content, guest_name } = req.validatedBody as CreateComment;
  const userId = req.user ? req.user.id : undefined;

  const comment = await commentService.createComment({
    postId,
    content,
    guest_name,
    userId,
  });

  // Will refactor later, just a basic email service for alerting new comments
  void sendNewCommentEmail({
    postTitle: String(postId),
    comment: content,
    authorEmail: 'danielgbenga11@gmail.com',
  }).catch(console.error);

  res.status(201).json(comment);
}

export async function updateComment(req: Request, res: Response) {
  const { id } = req.validatedParams as PostsParams;
  const { content } = req.validatedBody as UpdateComment;

  const comment = await commentService.updateComment(id, content);

  if (!comment) {
    return res.status(404).json({ type: 'api', message: 'Comment not found' });
  }

  res.json(comment);
}

export async function deleteComment(req: Request, res: Response) {
  const params = req.validatedParams as PostsParams;
  const { id } = params;

  const comment = await commentService.deleteComment(id);

  if (!comment) {
    return res.status(404).json({ message: 'Comment not found' });
  }

  res.status(204).send();
}
