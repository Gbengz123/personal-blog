import z from "zod";
import { ApproveCommentSchema, GetCommentsQuerySchema } from "../zodSchemas/comment.schema.js";

export type GetCommentsQuery = z.infer<typeof GetCommentsQuerySchema>
export type ApproveComment = z.infer<typeof ApproveCommentSchema>