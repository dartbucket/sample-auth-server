import { Request, Response, NextFunction } from "express";
type AsyncRouteHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<any>;

/**
 * Async Handler Middleware
 * Wraps async route handlers to automatically catch and forward errors
 *
 * @param fn - The async route handler function
 * @returns Express middleware function
 */
const asyncHandler = (fn: AsyncRouteHandler) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // Execute the async function and catch any errors
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export default asyncHandler;
