import type { Request, Response, NextFunction } from 'express';
import passport from '../config/passport.js';

function optionalAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  passport.authenticate(
    'jwt',
    { session: false },
    (err: unknown, user: Express.User | false) => {
      if (err) {
        return next(err);
      }

      // No token provided → continue as guest
      if (!req.headers.authorization) {
        return next();
      }

      // Token provided but invalid → reject
      if (!user) {
        return res.status(401).json({
          type: 'unauthorized',
          message: 'Invalid or expired token.',
        });
      }

      // Authenticated user
      req.user = user;

      next();
    }
  )(req, res, next);
}

export default optionalAuth;