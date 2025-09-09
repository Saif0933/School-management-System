// src/models/teacher.model.ts
import { Schema, model, Document } from "mongoose";
// 2️⃣ Define schema
const teacherSchema = new Schema({
    fullName: {
        type: String,
        required: true,
        trim: true,
    },
    subject: {
        type: String,
        required: true,
    },
    qualifications: {
        type: String,
        required: true,
    },
    contactNumber: {
        type: String,
        required: true,
    },
    joiningDate: {
        type: Date,
        required: true,
    },
    monthlySalary: {
        type: Number,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    address: {
        type: String,
        required: true,
    },
}, { timestamps: true });
// 3️⃣ Export model
export const Teacher = model("Teacher", teacherSchema);
//# sourceMappingURL=teacher.model.js.map