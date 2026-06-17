import { flattenError } from 'zod';
import type { ZodObject } from 'zod';
import { Request, Response, NextFunction } from 'express';

export default function validateSchema(schema: ZodObject) {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      console.log(result.data)
      return res.status(400).json({
        type: 'api-validation',
        message: 'Invalid request data',
        errors: flattenError(result.error),
      });
    } else {
      req.body = result.data
      next()
    }
  };
}
