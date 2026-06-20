import { flattenError } from 'zod';
import type { ZodObject } from 'zod';
import { Request, Response, NextFunction } from 'express';

type Schemas = {
  body?: ZodObject;
  query?: ZodObject;
  params?: ZodObject;
};

export default function validateRequest(schemas: Schemas) {
  return (req: Request, res: Response, next: NextFunction) => {
    const errors: Record<string, unknown> = {};

    if (schemas.body) {
      const result = schemas.body.safeParse(req.body);
      if (!result.success) {
        Object.assign(errors, flattenError(result.error))
      } else {
        req.validatedBody = result.data;
      }
    }

    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (!result.success) {
        Object.assign(errors, flattenError(result.error))
      } else {
        req.validatedQuery = result.data;
      }
    }

    if (schemas.params) {
      const result = schemas.params.safeParse(req.params);
      if (!result.success) {
        Object.assign(errors, flattenError(result.error))
      } else {
        req.validatedParams = result.data;
      }
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        type: 'api-validation',
        message: 'Invalid request data',
        errors,
      });
    }

    next();
  };
}