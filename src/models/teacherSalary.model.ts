// src/models/teacherSalary.model.ts

import { Schema, model, Document, Types } from "mongoose";

// 1️⃣ Define TypeScript interface
export interface ITeacherSalary extends Document {
  teacherId: Types.ObjectId;
  amount: number;
  month: string;
  year: number;
  paymentDate: Date;
  paymentMethod: "Cash" | "Cheque" | "Bank Transfer" | "Online Payment";
  remarks: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// 2️⃣ Define schema
const teacherSalarySchema = new Schema<ITeacherSalary>(
  {
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: "Teacher",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },  
    month: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: Number,
      required: true,
    },
    paymentDate: {
      type: Date,
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ["Cash", "Cheque", "Bank Transfer", "Online Payment"],
      required: true,
    },
    remarks: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// 3️⃣ Export model
export const TeacherSalary = model<ITeacherSalary>(
  "TeacherSalary",
  teacherSalarySchema
);
