import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response } from 'express';
import prisma from '../db/db.js';
import * as adminService from '../services/admin.service.js';

type Role = 'admin' | 'user';

// authenticate user, sign token and send the token to client

export function authenticateUser(role: Role) {
  return async function (req: Request, res: Response) {
    const { email, password } = req.body;

    let account;
    let userPayload

    if (role === 'admin') {
      account = await adminService.getAdmin({ email });
      userPayload = {
        id: account?.id,
        fullName: `${account?.first_name} ${account?.last_name}`,
        role: role,
      };
    } else {
      account = await prisma.user.findUnique({
        where: { email },
      });
      userPayload = {
        id: account?.id,
        username: account?.username,
        role: role,
      };
    }

    if (!account) {
      return res.status(401).json({
        type: 'api-authentication',
        message: 'Invalid email',
      });
    }

    const valid = await bcrypt.compare(password, account.password);

    if (!valid) {
      return res.status(401).json({
        type: 'api-authentication',
        message: 'Incorrect password',
      });
    }

    const token = jwt.sign(
      {
        id: account.id,
        role,
      },

      process.env.JWT_SECRET!,

      {
        expiresIn: '1d',
      }
    );

    res.json({
      token,
      user: userPayload
    });
  };
}
