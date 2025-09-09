// src/controllers/studentAttendanceController.ts
import {} from "express";
import { StudentAttendance } from "../models/studentAttendance.model.js";
import { Types } from "mongoose";
// 📌 Mark attendance (Create)
export const markAttendance = async (req, res) => {
    try {
        const { studentId, date, status } = req.body;
        if (!studentId || !date || !status) {
            return res.status(400).json({ message: "All fields are required" });
        }
        // Ensure valid ObjectId
        if (!Types.ObjectId.isValid(studentId)) {
            return res.status(400).json({ message: "Invalid studentId" });
        }
        const attendance = await StudentAttendance.create({
            studentId,
            date,
            status,
        });
        res.status(201).json({ message: "Attendance marked", attendance });
    }
    catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: "Attendance already marked for this student on this date" });
        }
        res.status(500).json({ message: "Error marking attendance", error: error.message });
    }
};
// 📌 Get single attendance record
export const getAttendanceById = async (req, res) => {
    try {
        const attendance = await StudentAttendance.findById(req.params.id).populate("studentId");
        if (!attendance) {
            return res.status(404).json({ message: "Attendance not found" });
        }
        res.json(attendance);
    }
    catch (error) {
        res.status(500).json({ message: "Error fetching attendance", error: error.message });
    }
};
// 📌 Get all attendance (with optional filters)
export const getAllAttendance = async (req, res) => {
    try {
        const { studentId, month, year } = req.query;
        const filter = {};
        if (studentId && Types.ObjectId.isValid(String(studentId))) {
            filter.studentId = studentId;
        }
        if (month && year) {
            const start = new Date(Number(year), Number(month) - 1, 1);
            const end = new Date(Number(year), Number(month), 0, 23, 59, 59);
            filter.date = { $gte: start, $lte: end };
        }
        else if (year) {
            const start = new Date(Number(year), 0, 1);
            const end = new Date(Number(year), 11, 31, 23, 59, 59);
            filter.date = { $gte: start, $lte: end };
        }
        const attendance = await StudentAttendance.find(filter).populate("studentId").sort({ date: -1 });
        res.json(attendance);
    }
    catch (error) {
        res.status(500).json({ message: "Error fetching attendance records", error: error.message });
    }
};
// 📌 Update attendance
export const updateAttendance = async (req, res) => {
    try {
        const { status, date } = req.body;
        const attendance = await StudentAttendance.findByIdAndUpdate(req.params.id, { status, date }, { new: true, runValidators: true });
        if (!attendance) {
            return res.status(404).json({ message: "Attendance not found" });
        }
        res.json({ message: "Attendance updated", attendance });
    }
    catch (error) {
        res.status(500).json({ message: "Error updating attendance", error: error.message });
    }
};
// 📌 Delete attendance
export const deleteAttendance = async (req, res) => {
    try {
        const attendance = await StudentAttendance.findByIdAndDelete(req.params.id);
        if (!attendance) {
            return res.status(404).json({ message: "Attendance not found" });
        }
        res.json({ message: "Attendance deleted" });
    }
    catch (error) {
        res.status(500).json({ message: "Error deleting attendance", error: error.message });
    }
};
//# sourceMappingURL=studentAttendance.controller.js.map