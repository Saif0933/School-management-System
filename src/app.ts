// src/app.ts

import express, { type Request, type Response } from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

// Routes
import studentRoutes from "./routers/student.routers.js";
import feeRouters from "./routers/fee.routers.js";
import studentAttendanceRouters from "./routers/studentAttendance.routes.js";
import teacherRouters from "./routers/teacher.routes.js";
import teacherSalaryRouters from "./routers/teacherSalary.routes.js";
import teacherAttendanceRouters from "./routers/teacherAttendance.routes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Health check route
app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "School Management API is running 🚀" });
});

// API Routes
app.use("/api/students", studentRoutes);
app.use("/api/fees", feeRouters);
app.use("/api/attendance", studentAttendanceRouters);

app.use("/api/teachers", teacherRouters);
app.use("/api/salaries", teacherSalaryRouters);
app.use("/api/attendance", teacherAttendanceRouters);

export default app;
