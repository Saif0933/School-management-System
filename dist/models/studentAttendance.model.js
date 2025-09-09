// src/models/studentAttendance.model.ts
import { Schema, model, Document, Types } from "mongoose";
// 2️⃣ Define Mongoose schema
const studentAttendanceSchema = new Schema({
    studentId: {
        type: Schema.Types.ObjectId,
        ref: "Student",
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    status: {
        type: String,
        enum: ["present", "absent"],
        required: true,
    },
}, {
    timestamps: true,
});
// 3️⃣ Prevent duplicate attendance for same student on the same date
studentAttendanceSchema.index({ studentId: 1, date: 1 }, { unique: true });
// 4️⃣ Export Model
export const StudentAttendance = model("StudentAttendance", studentAttendanceSchema);
//# sourceMappingURL=studentAttendance.model.js.map