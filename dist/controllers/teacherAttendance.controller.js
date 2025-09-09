// src/controllers/teacherAttendance.controller.ts
import {} from "express";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { TeacherAttendance } from "../models/teacherAttendance.model.js";
// ----------------------
// Create teacher attendance
// ----------------------
export const createTeacherAttendance = asyncHandler(async (req, res) => {
    const { teacherId, date, status } = req.body;
    if (!teacherId || !date || !status) {
        throw new ApiError(400, "Teacher ID, date, and status are required");
    }
    const attendanceDate = new Date(date);
    if (isNaN(attendanceDate.getTime())) {
        throw new ApiError(400, "Invalid date format");
    }
    // Check for duplicate attendance
    const existing = await TeacherAttendance.findOne({
        teacherId,
        date: attendanceDate,
    });
    if (existing) {
        throw new ApiError(409, "Attendance already marked for this teacher on this date");
    }
    const attendance = await TeacherAttendance.create({
        teacherId,
        date: attendanceDate,
        status,
    });
    res
        .status(201)
        .json(new ApiResponse(201, attendance, "Attendance marked successfully"));
});
// ----------------------
// Get all teacher attendance (with pagination + filters)
// ----------------------
export const getAllTeacherAttendance = asyncHandler(async (req, res) => {
    let { page = "1", limit = "10", status } = req.query;
    const pageNumber = parseInt(page, 10);
    const limitNumber = parseInt(limit, 10);
    const skip = (pageNumber - 1) * limitNumber;
    const filter = {};
    if (status)
        filter.status = status;
    const [records, totalCount] = await Promise.all([
        TeacherAttendance.find(filter)
            .skip(skip)
            .limit(limitNumber)
            .sort({ date: -1 })
            .populate("teacherId", "fullName subject"), // ✅ match Teacher model fields
        TeacherAttendance.countDocuments(filter),
    ]);
    const totalPages = Math.ceil(totalCount / limitNumber);
    res.status(200).json(new ApiResponse(200, {
        records,
        pagination: {
            page: pageNumber,
            limit: limitNumber,
            totalPages,
            totalCount,
        },
    }, "Teacher attendance records fetched successfully"));
});
// ----------------------
// Get single teacher attendance by ID
// ----------------------
export const getTeacherAttendanceById = asyncHandler(async (req, res) => {
    const attendance = await TeacherAttendance.findById(req.params.id).populate("teacherId", "fullName subject");
    if (!attendance)
        throw new ApiError(404, "Attendance record not found");
    res.status(200).json(new ApiResponse(200, attendance));
});
// ----------------------
// Delete teacher attendance
// ----------------------
export const deleteTeacherAttendance = asyncHandler(async (req, res) => {
    const attendance = await TeacherAttendance.findByIdAndDelete(req.params.id);
    if (!attendance)
        throw new ApiError(404, "Attendance record not found");
    res
        .status(200)
        .json(new ApiResponse(200, attendance, "Attendance record deleted"));
});
//# sourceMappingURL=teacherAttendance.controller.js.map