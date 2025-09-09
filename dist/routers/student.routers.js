// src/routes/student.routes.ts
import { Router } from "express";
import { createStudent, getStudents, getStudentById, updateStudent, deleteStudent, } from "../controllers/student.controller.js";
const router = Router();
// Create a new student
router.post("/create", createStudent);
// Get all students
router.get("/", getStudents);
// Get a single student by ID
router.get("/:id", getStudentById);
// Update a student
router.put("/:id", updateStudent);
// Delete a student
router.delete("/:id", deleteStudent);
export default router;
//# sourceMappingURL=student.routers.js.map