// src/controllers/student.controller.ts

import type { Request, Response } from "express";
import Student, { type IStudent } from "../models/student.model.js";

// 📌 Create a new student
export const createStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      fullName,
      className,
      section,
      rollNumber,
      dateOfBirth,
      parentContact,
      enrollmentDate,
      address,
    } = req.body;

    // Check if roll number already exists
    const existingStudent = await Student.findOne({ rollNumber });
    if (existingStudent) {
      res.status(400).json({ success: false, message: "Roll number already exists" });
      return;
    }

    const student = new Student({
      fullName,
      className,
      section,
      rollNumber,
      dateOfBirth,
      parentContact,
      enrollmentDate,
      address,
    });

    const savedStudent = await student.save();
    res.status(201).json({ success: true, data: savedStudent });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
};

// 📌 Get all students
export const getStudents = async (_req: Request, res: Response): Promise<void> => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
};

// 📌 Get student by ID
export const getStudentById = async (req: Request, res: Response): Promise<void> => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(404).json({ success: false, message: "Student not found" });
      return;
    }
    res.status(200).json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
};

// 📌 Update student
export const updateStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) {
      res.status(404).json({ success: false, message: "Student not found" });
      return;
    }
    res.status(200).json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
};

// 📌 Delete student
export const deleteStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      res.status(404).json({ success: false, message: "Student not found" });
      return;
    }
    res.status(200).json({ success: true, message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
};
