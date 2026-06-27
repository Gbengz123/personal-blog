import type z from "zod";
import type { commentSchema, postSchema, PostSummariesSchema, PostSummarySchema } from "../schemas/post.schema";

export type PostSummary = z.infer<typeof PostSummarySchema>

export type Post = z.infer<typeof postSchema>
export type Comment = z.infer<typeof commentSchema>

export type PostSummaries = z.infer<typeof PostSummariesSchema>