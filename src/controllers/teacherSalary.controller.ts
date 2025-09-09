// src/controllers/teacherSalary.controller.ts

import { type Request, type Response } from "express";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { TeacherSalary, type ITeacherSalary } from "../models/teacherSalary.model.js";

// ======================
// Create salary record
// ======================
export const createTeacherSalary = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const {
      teacherId,
      amount,
      month,
      year,
      paymentDate,
      paymentMethod,
      remarks,
    } = req.body;

    // Validation
    if (
      !teacherId ||
      amount === undefined ||
      !month ||
      !year ||
      !paymentDate ||
      !paymentMethod ||
      !remarks
    ) {
      throw new ApiError(400, "All fields are required");
    }

    // Create salary record
    const salary: ITeacherSalary = await TeacherSalary.create({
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
      .json(
        new ApiResponse(201, salary, "Salary record created successfully")
      );
  }
);

// ======================
// Get all teacher salaries (pagination)
// ======================
export const getAllTeacherSalaries = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 10;
    const skip = (page - 1) * limit;

    const total = await TeacherSalary.countDocuments();
    const salaries = await TeacherSalary.find()
      .populate("teacherId", "name subject") // ✅ only select needed fields
      .skip(skip)
      .limit(limit);

    res.status(200).json(
      new ApiResponse(
        200,
        { salaries, total, page, limit },
        "Salaries fetched successfully"
      )
    );
  }
);

// ======================
// Get salary by ID
// ======================
export const getTeacherSalaryById = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const salary = await TeacherSalary.findById(id).populate(
      "teacherId",
      "name subject"
    );

    if (!salary) throw new ApiError(404, "Salary record not found");

    res
      .status(200)
      .json(new ApiResponse(200, salary, "Salary record fetched successfully"));
  }
);

// ======================
// Delete salary record
// ======================
export const deleteTeacherSalary = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const salary = await TeacherSalary.findByIdAndDelete(id);

    if (!salary) throw new ApiError(404, "Salary record not found");

    res
      .status(200)
      .json(new ApiResponse(200, salary, "Salary record deleted successfully"));
  }
);
