import z from "zod"
import { CommentSchema } from "../schemas/comment.schema"

export type Comment = z.infer<typeof CommentSchema>

export interface CreateComment {
  postId: number;
  content: string;
  guest_name?: string;
}
