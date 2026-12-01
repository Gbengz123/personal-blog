import z from 'zod';
import {
  CommentStatusSchema,
  CommentStatsSchema,
  CommentsWithPaginationSchema,
  ApproveCommentSchema,
} from '../zodSchema/comment.schema';

export type CommentStatus = z.infer<typeof CommentStatusSchema>;
export type AuthorType = 'guest' | 'registered';
export interface CommentsQuery {
  page: number;
  limit: number;
  search: string;
  status?: CommentStatus;
  authorType?: AuthorType;
}

export type CommentsWithPagination = z.infer<
  typeof CommentsWithPaginationSchema
>;

export type ApproveComment = z.infer<typeof ApproveCommentSchema>;

export type CommentStats = z.infer<typeof CommentStatsSchema>;
