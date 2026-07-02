import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import prisma from '../db/db.js';

const options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

  secretOrKey: process.env.JWT_SECRET!,
};

passport.use(
  new JwtStrategy(options, async (payload, done) => {
    try {
      /*
        payload = decoded JWT payload
        Example:
        {
          id: "123",
          iat: ...
          exp: ...
        }
      */

      let account;

      if (payload.role === 'admin') {
        account = await prisma.admin.findUnique({
          where: {
            id: payload.id,
          },
          select: {id: true, first_name: true}
        });
      } else {
        account = await prisma.user.findUnique({
          where: {
            id: payload.id,
          },
          select: { id: true, username: true, email: true },
        });
      }

      if (!account) {
        return done(null, false, { message: 'User no longer exists' });
      }

      return done(null, account);
    } catch (error) {
      return done(error, false);
    }
  })
);

export default passport;
