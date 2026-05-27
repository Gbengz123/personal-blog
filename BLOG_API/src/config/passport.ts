import passport from "passport";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import prisma from "../db/db.js";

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

      const user = await prisma.user.findUnique({
        where: {
          id: payload.id,
        },
      });

      if (!user) {
        return done(null, false, { message: "User no longer exists" });
      }

      return done(null, user);
    } catch (error) {
      return done(error, false);
    }
  })
);

export default passport;