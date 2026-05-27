import passport from "../config/passport.js";

const requireAuth = passport.authenticate(
  "jwt",
  { session: false }
);

export default requireAuth;