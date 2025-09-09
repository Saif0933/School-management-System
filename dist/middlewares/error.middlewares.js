// src/middlewares/error.middleware.ts
import { ZodError } from "zod";
import { zodError } from "../validators/index.js"; // Adjust import path if needed
const globalErrorHandler = (err, req, res, _next) => {
    const statusCode = err.statusCode || 500;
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
//# sourceMappingURL=error.middlewares.js.map