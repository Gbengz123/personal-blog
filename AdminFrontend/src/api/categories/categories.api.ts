import type { Categories } from '../../types/postTypes';
import { CategoriesSchema } from '../../zodSchema/post.schema';
import apiRequest from '../core/apiRequest';

export async function getCategories(
  token: string,
  logout: () => void
): Promise<Categories> {
  return apiRequest({
    url: 'posts/categories',
    method: 'GET',
    schema: CategoriesSchema,
    token,
    logout,
  });
}
