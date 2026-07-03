import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response } from 'express';
import prisma from '../db/db.js';
import * as adminService from '../services/prisma/admin.service.js';
import * as userService from '../services/prisma/user.service.js';
import { RegisterUser } from '../types/auth.types.js';
import type { Login, Role } from '../types/auth.types.js';

// authenticate user, sign token and send the token to client

export function authenticateUser(role: Role) {
  return async function (req: Request, res: Response) {
    const { email, password } = req.validatedBody as Login;

    let account;
    let userPayload;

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
        message: 'Invalid email or Password',
      });
    }

    const valid = await bcrypt.compare(password, account.password);

    if (!valid) {
      return res.status(401).json({
        type: 'api-authentication',
        message: 'Invalid email or Password',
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
      user: userPayload,
    });
  };
}

export async function registerUser(req: Request, res: Response) {
  const { username, email, password } = req.validatedBody as RegisterUser;

  // Check username
  const existingUsername = await userService.getUsername(username);

  if (existingUsername) {
    return res.status(409).json({
      type: 'api-authentication',
      message: 'Username is already taken.',
    });
  }

  // Check email
  const existingEmail = await userService.getEmail(email);

  if (existingEmail) {
    return res.status(409).json({
      type: 'api-authentication',
      message: 'Email is already in use.',
    });
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  // Create User
  const user = await userService.createUser({
    username,
    email,
    password: hashedPassword,
  });

  res.status(201).json(user);
}
