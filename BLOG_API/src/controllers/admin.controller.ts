import type { Request, Response } from 'express';
import * as adminService from '../services/prisma/admin.service.js';

export async function getAdmin({ params: { id } }: Request, res: Response) {
  const admin = await adminService.getAdmin({ id: Number(id) });

  if (!admin) {
    return res.status(404).json({
      type: 'api',
      message: 'Admin not found',
    });
  }

  res.json(admin);
}
