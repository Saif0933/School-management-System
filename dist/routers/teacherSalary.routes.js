// src/routes/teacherSalary.routes.ts
import { Router } from "express";
import { createTeacherSalary, getAllTeacherSalaries, getTeacherSalaryById, deleteTeacherSalary, } from "../controllers/teacherSalary.controller.js";
const router = Router();
// ✅ Create a teacher salary record
router.post("/create", createTeacherSalary);
// ✅ Get all teacher salary records with optional pagination/filtering
router.get("/", getAllTeacherSalaries);
// ✅ Get a specific teacher salary record
router.get("/:id", getTeacherSalaryById);
// ✅ Delete a teacher salary record
router.delete("/:id", deleteTeacherSalary);
export default router;
//# sourceMappingURL=teacherSalary.routes.js.map