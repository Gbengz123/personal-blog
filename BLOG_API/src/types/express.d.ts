declare global {
  namespace Express {
    interface Request {
      validatedQuery?: unknown;
      validatedBody?: unknown;
      validatedParams?: unknown;
    }
    interface User {
      id: number;
      role: 'admin' | 'user';
    }
  }
}

export {};