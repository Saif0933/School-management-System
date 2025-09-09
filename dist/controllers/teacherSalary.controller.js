// src/controllers/teacherSalary.controller.ts
import {} from "express";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { TeacherSalary } from "../models/teacherSalary.model.js";
// ======================
// Create salary record
// ======================
export const createTeacherSalary = asyncHandler(async (req, res) => {
    const { teacherId, amount, month, year, paymentDate, paymentMethod, remarks, } = req.body;
    // Validation
    if (!teacherId ||
        amount === undefined ||
        !month ||
        !year ||
        !paymentDate ||
        !paymentMethod ||
        !remarks) {
        throw new ApiError(400, "All fields are required");
    }
    // Create salary record
    const salary = await TeacherSalary.create({
        teacherId,
        amount,
        month,
        year,
        paymentDate,
        paymentMethod,
        remarks,
    });
    res
        .status(201)
        .json(new ApiResponse(201, salary, "Salary record created successfully"));
});
// ======================
// Get all teacher salaries (pagination)
// ======================
export const getAllTeacherSalaries = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;
    const total = await TeacherSalary.countDocuments();
    const salaries = await TeacherSalary.find()
        .populate("teacherId", "name subject") // ✅ only select needed fields
        .skip(skip)
        .limit(limit);
    res.status(200).json(new ApiResponse(200, { salaries, total, page, limit }, "Salaries fetched successfully"));
});
// ======================
// Get salary by ID
// ======================
export const getTeacherSalaryById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const salary = await TeacherSalary.findById(id).populate("teacherId", "name subject");
    if (!salary)
        throw new ApiError(404, "Salary record not found");
    res
        .status(200)
        .json(new ApiResponse(200, salary, "Salary record fetched successfully"));
});
// ======================
// Delete salary record
// ======================
export const deleteTeacherSalary = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const salary = await TeacherSalary.findByIdAndDelete(id);
    if (!salary)
        throw new ApiError(404, "Salary record not found");
    res
        .status(200)
        .json(new ApiResponse(200, salary, "Salary record deleted successfully"));
});
//# sourceMappingURL=teacherSalary.controller.js.map