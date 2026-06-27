import apiRequest from '../../../shared/api/apiRequest';
import {
  postSchema,
  PostSummariesSchema,
} from '../../../shared/schemas/post.schema';
import type { Post, PostSummaries } from '../../../shared/types/post';

export async function getSummaryPosts(query: string): Promise<PostSummaries> {
  return apiRequest({
    url: `posts?${query}&summary=true&commentCount=true&pagination=true`,
    method: 'GET',
    schema: PostSummariesSchema,
  });
}

export async function getPost(id: number): Promise<Post> {
  return apiRequest({
    url: `posts/${id}`,
    method: 'GET',
    schema: postSchema,
  });
}
