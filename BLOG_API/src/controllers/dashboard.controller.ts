import * as dashboardService from '../services/prisma/dashboard.service.js';
import { Request, Response } from 'express';

export async function getDasboardData(req: Request, res: Response) {
  const dashboardData = await dashboardService.getDashboardData();

  res.json(dashboardData);
}
