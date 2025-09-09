// src/routes/teacherAttendance.routes.ts
import { Router } from "express";
import { createTeacherAttendance, getAllTeacherAttendance, getTeacherAttendanceById, deleteTeacherAttendance, } from "../controllers/teacherAttendance.controller.js";
const router = Router();
// POST - Mark attendance
router.post("/create", createTeacherAttendance);
// GET - List attendance with pagination & optional filters
router.get("/", getAllTeacherAttendance);
// GET - Single attendance by ID
router.get("/:id", getTeacherAttendanceById);
// DELETE - Delete attendance by ID
router.delete("/:id", deleteTeacherAttendance);
export default router;
//# sourceMappingURL=teacherAttendance.routes.js.map