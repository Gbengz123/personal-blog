import z from "zod";
import { ApproveCommentSchema, CreateCommentSchema, GetCommentsQuerySchema } from "../zodSchemas/comment.schema.js";

export type GetCommentsQuery = z.infer<typeof GetCommentsQuerySchema>
export type ApproveComment = z.infer<typeof ApproveCommentSchema>
export type CreateComment= z.infer<typeof CreateCommentSchema>