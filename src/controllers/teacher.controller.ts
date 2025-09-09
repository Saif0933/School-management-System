// src/controllers/teacher.controller.ts

import { type Request, type Response } from "express";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Teacher, type ITeacher } from "../models/teacher.model.js";

// ----------------------
// Create teacher
// ----------------------
export const createTeacher = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const {
      fullName,
      subject,
      qualifications,
      contactNumber,
      joiningDate,
      monthlySalary,
      email,
      address,
    } = req.body as ITeacher;

    // Validation
    if (
      !fullName ||
      !subject ||
      !qualifications ||
      !contactNumber ||
      !joiningDate ||
      monthlySalary === undefined ||
      !email ||
      !address
    ) {
      throw new ApiError(400, "All fields are required");
    }

    // Check for duplicate email
    const existingTeacher = await Teacher.findOne({ email });
    if (existingTeacher) {
      throw new ApiError(400, "Teacher with this email already exists");
    }

    // Create teacher
    const teacher = await Teacher.create({
      fullName,
      subject,
      qualifications,
      contactNumber,
      joiningDate: new Date(joiningDate),
      monthlySalary,
      email,
      address,
    });

    res
      .status(201)
      .json(new ApiResponse(201, teacher, "Teacher created successfully"));
  }
);

// ----------------------
// Get all teachers (with pagination)
// ----------------------
export const getAllTeachers = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    let { page = "1", limit = "10" } = req.query;

    const pageNumber = parseInt(page as string, 10);
    const limitNumber = parseInt(limit as string, 10);
    const skip = (pageNumber - 1) * limitNumber;

    const [teachers, totalCount] = await Promise.all([
      Teacher.find().skip(skip).limit(limitNumber),
      Teacher.countDocuments(),
    ]);

    const totalPages = Math.ceil(totalCount / limitNumber);

    res.status(200).json(
      new ApiResponse(
        200,
        {
          teachers,
          pagination: {
            page: pageNumber,
            limit: limitNumber,
            totalPages,
            totalCount,
          },
        },
        "Teachers fetched successfully"
      )
    );
  }
);

// ----------------------
// Get teacher by ID
// ----------------------
export const getTeacherById = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) throw new ApiError(404, "Teacher not found");

    res
      .status(200)
      .json(new ApiResponse(200, teacher, "Teacher fetched successfully"));
  }
);

// ----------------------
// Delete teacher
// ----------------------
export const deleteTeacher = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);
    if (!teacher) throw new ApiError(404, "Teacher not found");

    res
      .status(200)
      .json(new ApiResponse(200, teacher, "Teacher deleted successfully"));
  }
);
