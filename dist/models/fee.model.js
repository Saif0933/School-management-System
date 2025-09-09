// src/models/fee.model.ts
import { Schema, model, Document } from "mongoose";
// 2️⃣ Define Mongoose schema
const feeSchema = new Schema({
    studentName: {
        type: String,
        required: true,
        trim: true,
    },
    academicYear: {
        type: String,
        required: true,
        trim: true,
    },
    totalFeeAmount: {
        type: Number,
        required: true,
        min: 0,
    },
    paidAmount: {
        type: Number,
        required: true,
        min: 0,
    },
    pendingAmount: {
        type: Number,
        required: true,
        min: 0,
    },
    paymentDate: {
        type: Date,
        required: true,
        default: Date.now,
    },
    paymentMethod: {
        type: String,
        enum: ["Cash", "Bank Transfer", "Online Payment", "Cheque", "Card"],
        required: true,
    },
    remarks: {
        type: String,
        trim: true,
    },
}, { timestamps: true });
// 3️⃣ Create and export model
export const Fee = model("Fee", feeSchema);
//# sourceMappingURL=fee.model.js.map