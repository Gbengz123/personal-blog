import apiRequest from '../../../shared/api/apiRequest';
import { HomeSchema } from '../schemas/home.schema';
import type { HomeData } from '../types/home.types';

export async function getHome(): Promise<HomeData> {
  return apiRequest({
    url: 'home',
    method: 'GET',
    schema: HomeSchema,
  });
}
