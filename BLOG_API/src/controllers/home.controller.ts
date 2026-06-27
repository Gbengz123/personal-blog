import type { Response, Request } from 'express';
import * as homeService from '../services/home.service.js';

export async function getHome(req: Request, res: Response) {
  const homeData = await homeService.getHome();

  res.json(homeData);
}
