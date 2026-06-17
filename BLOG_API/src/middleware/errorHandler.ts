import { Request, Response, } from 'express';

// General/global error handler for things like db error
export default function errorHandler(
  err: Error,
  req: Request,
  res: Response,
) {
  console.error(err);

  return res.status(500).json({
    type: 'api',
    message: err.message || 'Internal Server Error',
  });
}
