import type { PostsQuery } from '../types/postTypes';

export default function buildPostQuery(params: PostsQuery): string {
  const query = new URLSearchParams();

  if (params.published !== undefined) {
    query.append('published', params.published.toString());
  }

  if (params.search) {
    query.append('search', params.search);
  }

  query.append('page', String(params.page ?? 1));
  query.append('limit', String(params.limit ?? 10));

  return query.toString();
}
