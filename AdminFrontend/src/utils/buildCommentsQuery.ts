import type { CommentsQuery } from '../types/commentTypes';

export default function buildCommentsQuery(params: CommentsQuery): string {
  const query = new URLSearchParams();

  // pagination (always included)
  query.set('page', String(params.page ?? 1));
  query.set('limit', String(params.limit ?? 7));

  // optional filters
  if (params.search) {
    query.set('search', params.search);
  }

  if (params.status) {
    query.set('status', params.status);
  }

  if (params.authorType) {
    query.set('authorType', params.authorType);
  }

  return query.toString();
}
