import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
export function handleErrors(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (err instanceof AppError) {
    console.error(
      `[${new Date().toISOString()}] ERROR ${req.method} ${req.originalUrl} ${err.statusCode} ${err.message}`,
    );
    return res
      .status(err.statusCode)
      .json({ success: false, message: err.message });
  }
  if (err instanceof Error) {
    console.error(
      `[${new Date().toISOString()}] ERROR ${req.method} ${req.originalUrl} 500 ${err.message}`,
    );
    return res.status(500).json({ success: false, message: err.message });
  }
  console.error(
    `[${new Date().toISOString()}] ERROR ${req.method} ${req.originalUrl} 500 Unknown error`,
  );
  return res.status(500).json({ success: false, message: "Unknown error" });
}
