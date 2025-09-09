// src/models/student.model.ts

import { Schema, model, Document } from "mongoose";

// 1️⃣ Define TypeScript interface
export interface IStudent extends Document {
  fullName: string;
  className: string; // 'class' is a reserved keyword
  section: string;
  rollNumber: number;
  dateOfBirth?: Date;
  parentContact: {
    phone: string;
  };
  enrollmentDate: Date;
  address: string;
}

// 2️⃣ Create Mongoose schema
const studentSchema = new Schema<IStudent>(
  {
    fullName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
    },
    className: {
      type: String,
      required: [true, "Class is required"],
    },
    section: {
      type: String,
      required: [true, "Section is required"],
    },
    rollNumber: {
      type: Number,
      required: [true, "Roll number is required"],
      unique: true,
    },
    dateOfBirth: {
      type: Date,
    },
    parentContact: {
      type: Number,
      required: [true, "Parent's contact number is required"],
    },
    enrollmentDate: {
      type: Date,
      required: [true, "Enrollment date is required"],
    },
    address: {
      type: String,
    },
  },
  {
    timestamps: true, // automatically adds createdAt & updatedAt
  }
);

// 3️⃣ Create and export model
const Student = model<IStudent>("Student", studentSchema);
export default Student;
