import z from "zod";
import { SavePostSchema, GetPostsQuerySchema, PostParamsSchema } from "../zodSchemas/post.schema.js";
import type { JsonValue, InputJsonValue } from "@prisma/client/runtime/library";

export type SavePost = Omit<z.infer<typeof SavePostSchema>, 'content'> & { content: JsonValue | InputJsonValue };

export type GetPostsQuery = z.infer<typeof GetPostsQuerySchema>;
export type PostsParams = z.infer<typeof PostParamsSchema>;