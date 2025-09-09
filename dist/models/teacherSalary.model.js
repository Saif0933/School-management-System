// src/models/teacherSalary.model.ts
import { Schema, model, Document, Types } from "mongoose";
// 2️⃣ Define schema
const teacherSalarySchema = new Schema({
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
}, { timestamps: true });
// 3️⃣ Export model
export const TeacherSalary = model("TeacherSalary", teacherSalarySchema);
//# sourceMappingURL=teacherSalary.model.js.map