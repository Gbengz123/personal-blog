import type z from "zod";
import type { PostSummariesSchema, PostSummarySchema } from "../schemas/post.schema";

export type PostSummary = z.infer<typeof PostSummarySchema>

export type PostSummaries = z.infer<typeof PostSummariesSchema>