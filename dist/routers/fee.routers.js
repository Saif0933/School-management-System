// src/routes/fee.routes.ts
import { Router } from "express";
import { createFee, getAllFees, getFeeById, updateFee, deleteFee, } from "../controllers/fee.controller.js";
const router = Router();
// ✅ Create a new fee record
router.post("/create", createFee);
// ✅ Get all fee records
router.get("/", getAllFees);
// ✅ Get a single fee record by ID
router.get("/:id", getFeeById);
// ✅ Update a fee record by ID
router.put("/:id", updateFee);
// ✅ Delete a fee record by ID
router.delete("/:id", deleteFee);
export default router;
//# sourceMappingURL=fee.routers.js.map