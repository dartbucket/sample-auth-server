import { Request, Response, NextFunction } from "express";

interface AppError extends Error {
  statusCode?: number;
}

// Error-handling middleware
function errorHandler(
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) {
  const status = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(status).json({
    success: false,
    error: {
      message,
      status,
    },
  });
}

export default errorHandler;
