// src/middlewares/error.middleware.ts

import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { zodError } from "../validators/index.js"; // Adjust import path if needed

const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const statusCode: number = err.statusCode || 500;

  // Handle Zod validation errors
  if (err instanceof ZodError) {
    const zodErr = zodError(err);
    res.status(400).json({
      success: false,
      message: "Validation Error",
      errors: zodErr,
    });
    return;
  }

  // Handle all other errors
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    errors: err.errors || [],
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

export default globalErrorHandler;
