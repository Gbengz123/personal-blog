import apiRequest from '../../../shared/api/apiRequest';
import { PostSummariesSchema } from '../../../shared/schemas/post.schema';
import type { PostSummaries } from '../../../shared/types/post';

export async function getSummaryPosts(query: string): Promise<PostSummaries> {
  return apiRequest({
    url: `posts?${query}&summary=true&commentCount=true&pagination=true`,
    method: 'GET',
    schema: PostSummariesSchema,
  });
}
