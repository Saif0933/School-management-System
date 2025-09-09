// src/routes/teacher.routes.ts
import { Router } from "express";
import { createTeacher, getAllTeachers, getTeacherById, deleteTeacher, } from "../controllers/teacher.controller.js";
const router = Router();
// @route   GET /api/teachers
router.get("/", getAllTeachers);
// @route   POST /api/teachers/create
router.post("/create", createTeacher);
// @route   GET /api/teachers/:id
router.get("/:id", getTeacherById);
// @route   DELETE /api/teachers/:id
router.delete("/:id", deleteTeacher);
export default router;
//# sourceMappingURL=teacher.routes.js.map