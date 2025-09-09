import express from "express";
import { markAttendance, getAttendanceById, getAllAttendance, updateAttendance, deleteAttendance, } from "../controllers/studentAttendance.controller.js";
const router = express.Router();
router.post("/", markAttendance);
router.get("/", getAllAttendance);
router.get("/:id", getAttendanceById);
router.put("/:id", updateAttendance);
router.delete("/:id", deleteAttendance);
export default router;
//# sourceMappingURL=studentAttendance.routes.js.map